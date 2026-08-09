import { details } from "/static/script/modules/errors.js";
import { redirect } from "/static/script/modules/utils.js";
import { logging } from "/static/script/modules/logging.js";

logging.init("/s/index", true);

const qsp = new URLSearchParams(location.search);
if (qsp.has("d")) {
    let data = {};
    try {
        data = JSON.parse(atob(qsp.get("d")));
        console.debug(data)
        document.getElementById("error_code").innerText = data.code;
        document.getElementById("error_url").innerText = data.location;
        document.getElementById("error_details").innerText = details[data.lang][data.code];
        document.title += ` ${data.error?'error':'warning'} ${data.code}`;
        if (data.code === 301) {
            document.querySelector("p.extra.hidden").classList.remove('hidden');
            document.getElementById("error_extra").innerText = data.to;
            document.getElementById("error_extra").href = data.to;
        }
    } catch(e) {
        logging.error(e);
        redirect(-1);
    }
} else {
    logging.warn("Not a real error. so redirect back to -1...");
    redirect(-1);
}
