// 학생 화면과 교사 화면이 함께 쓰는 코드
function $(id) { return document.getElementById(id); }
function show(id, on) { $(id).classList.toggle('hidden', !on); }

function el(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function setMsg(text, isError) {
  var m = $('msg');
  m.textContent = text || '';
  m.className = 'msg' + (isError ? ' err' : '') + (text ? '' : ' hidden');
}

// 'Content-Type: text/plain' 이어야 앱스크립트가 다른 주소(GitHub Pages)의 요청을 받습니다.
async function api(body) {
  if (!window.API_URL) throw new Error('config.js에 웹 앱 주소를 먼저 넣어 주세요.');
  var res, out;
  try {
    res = await fetch(window.API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    out = await res.json();
  } catch (e) {
    throw new Error('서버에 연결하지 못했어요. 인터넷을 확인하고 다시 해 주세요.');
  }
  if (!out.ok) {
    var err = new Error(out.error);
    err.code = out.code;
    throw err;
  }
  return out.data;
}

function md(text) { var p = text.split('-'); return Number(p[1]) + '/' + Number(p[2]); }
function addDays(text, n) {
  var p = text.split('-');
  return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)).toISOString().slice(0, 10);
}
function weekday(text) {
  return '일월화수목금토'[new Date(text + 'T00:00:00Z').getUTCDay()];
}
