export function sel(selector) {return document.querySelector(selector);}
export const cursor = {
    set: (elem, name) => {elem.style.cursor=name;},
    reset: (elem) => {elem.style.cursor="";}
}
export async function wait(millis) {return new Promise((resolve, reject) => {setTimeout(() => {cursor.reset(sel("html"));resolve();}, millis);cursor.set(sel("html"), "wait");});}
export function redirect(url) {    
    if (typeof url === String || typeof url === Number) {throw new TypeError("url is not string or number");}
    setTimeout(() => {if (typeof url === String) {location.href = url;} else {history.go(url);}}, 250);
}
export const network = {
    headers: {
        "x-user-agent": "fetchUtils.web/1.0.0",
        "x-token": "[REDACTED]"
    },
    get: async (url) => {
        return fetch(url, {
            headers: network.headers,
            cache: "no-cache",
            method: "GET"
        }).then(async (res)=>{
            return res.text().then((t)=>{
                return {
                    code: res.status,
                    data: t
                };
            });
        }).catch((reason)=>{
            return {
                code: "500",
                data: reason
            };
        });
    },
    post: async (url, data) => {
        return fetch(url, {
            headers: network.headers,
            cache: "no-cache",
            method: "POST",
            body: data
        }).then(async (res)=>{
            return res.text().then((t)=>{
                return {
                    code: res.status,
                    data: t
                };
            });
        }).catch((reason)=>{
            return {
                code: "500",
                data: reason
            };
        });
    }
}
