const AppName = "gh-site";
const sendDataUrl = location.protocol;
let _pre = '\0';
let _suf = [];
let _senddata = false;

export const logging = {
    init: (moduleName, sendData) => {
        _pre = `%c${String(AppName)}%c${String(moduleName)}%c`;
        _suf = [
            "background:darkorange;color:white;font-weight:bold;border-radius:4px 0 0 4px;padding:0 3px;display:inline-block",
            "background:black;color:white;font-weight:bold;border-radius:0 4px 4px 0;padding:0 3px;display:inline-block",
            ""
        ];
        _senddata = Boolean(sendData);
        return
    },
    debug: (data) => {
        console.debug(_pre, _suf[0], _suf[1], _suf[2], data);
    },
    log: (data) => {
        console.log(_pre, _suf[0], _suf[1].replace("black", "blue"), _suf[2], data);
    },
    warn: (data) => {
        console.warn(_pre, _suf[0], _suf[1].replace("black", "orange"), _suf[2], data);
    },
    error: (data) => {
        console.error(_pre, _suf[0], _suf[1].replace("black", "red"), _suf[2], data);
        if (_senddata) {
            let _url = sendDataUrl;
            _url += `/api/collect/error?data=${btoa(JSON.stringify({loc: location.href, data: String(data)}))}`;
            fetch(_url);
        }
    },
    critical: (data) => {
        console.error(_pre, _suf[0], _suf[1].replace("black", "darkred"), _suf[2], data);
        if (_senddata) {
            let _url = sendDataUrl;
            _url += `/api/collect/fatal?data=${btoa(JSON.stringify({loc: location.href, data: String(data)}))}`;
            fetch(_url);
        }
        setTimeout(() => {
            location.pathname = `/s?d=${btoa(JSON.stringify({error: true,location: location.href,code: 408,lang: "en"}))}`;
        }, 2000);
    }
};
