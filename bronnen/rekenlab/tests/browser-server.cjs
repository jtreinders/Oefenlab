const { spawn } = require('node:child_process');
const path = require('node:path');

module.exports = function startBrowserServer(port, { wrongModuleMime = false } = {}) {
  const directory = path.resolve(__dirname, '../../../site');
  const python = `import functools, http.server

class Host(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    disable_nagle_algorithm = True

    def end_headers(self):
        if self.path.endswith(('.js', '.css', '.woff2')):
            self.send_header('Cache-Control', 'public, max-age=1800, immutable')
        super().end_headers()

    def guess_type(self, path):
        if ${wrongModuleMime ? 'True' : 'False'} and path.endswith('.mjs'):
            return 'application/octet-stream'
        return super().guess_type(path)

    def log_message(self, *args):
        pass

http.server.ThreadingHTTPServer.request_queue_size = 128
handler = functools.partial(Host, directory=${JSON.stringify(directory)})
http.server.ThreadingHTTPServer(('127.0.0.1', ${port}), handler).serve_forever()
`;
  return spawn(process.env.PYTHON || 'python3', ['-c', python], { stdio: 'ignore' });
};
