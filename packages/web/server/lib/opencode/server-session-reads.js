// This server's own background runtimes read sessions with only the backend credential, no
// signed-in person. A backend that serves a session only to a person entitled to it (a person-scoped deployment)
// refuses every such read, so its launcher sets OPENCHAMBER_SERVER_SESSION_READS=off and the runtimes make none:
// notifications keep their generic text, the work-status panel shows no pins, and session goals and session assist
// do not run. Stock (unset): on.
const SERVER_SESSION_READS_ENV = 'OPENCHAMBER_SERVER_SESSION_READS';

export const serverSessionReadsEnabled = (env = process.env) => env?.[SERVER_SESSION_READS_ENV] !== 'off';
