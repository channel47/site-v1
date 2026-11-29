"""Check the studio, redirects, discovery files and published media against a running build."""
import sys
from html.parser import HTMLParser
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, build_opener, urlopen
from xml.etree import ElementTree

origin = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3100').rstrip('/')
site = 'https://channel47.dev'
repo = 'https://github.com/channel47/mcps/tree/main'


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.anchors = []
        self.canonical = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'a':
            self.anchors.append(attrs.get('href', ''))
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs.get('href')


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def read(path):
    with urlopen(origin + path) as response:
        return response.read()


page = Links()
page.feed(read('/').decode())
assert page.canonical.rstrip('/') == site
assert any(link.split('?')[0] == 'mailto:jackson@channel47.dev' for link in page.anchors)
assert {repo + '/google-ads', repo + '/bing-ads'} <= set(page.anchors)

urls = ElementTree.fromstring(read('/sitemap.xml')).findall('.//{*}loc')
assert {node.text.rstrip('/') for node in urls} == {site, site + '/privacy', site + '/terms'}
assert site.encode() in read('/llms.txt')
assert read('/opengraph-image').startswith(b'\x89PNG')
assert read('/posts/google-flow-tablet-grid-blue.jpg').startswith(b'\xff\xd8')

opener = build_opener(NoRedirect())
for path, destination in [
    ('/browse', '/'), ('/about', '/'), ('/newsletter', '/'),
    ('/notes/example', '/'), ('/posts/example', '/'),
    ('/projects/google-ads', repo + '/google-ads'),
    ('/connectors/bing-ads', repo + '/bing-ads'),
]:
    try:
        opener.open(origin + path)
    except HTTPError as error:
        assert error.code == 308, (path, error.code)
        assert error.headers['Location'] in [destination, origin + destination], path
    else:
        raise AssertionError(f'Missing redirect for {path}')
print('Studio links, contact address, sitemap, social image, article media and legacy redirects passed.')
