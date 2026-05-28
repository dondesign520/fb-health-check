'use client';

import { useMemo, useState } from 'react';

type CheckItem = { id: string; label: string };
type Section = { id: string; title: string; subtitle: string; items: CheckItem[] };

const sections: Section[] = [
  {
    id: 'front',
    title: '一、粉專門面健檢',
    subtitle: '陌生人點進你的粉專後，能不能快速看懂你是誰、賣什麼。',
    items: [
      { id: 'front-1', label: '粉專名稱清楚好記' },
      { id: 'front-2', label: '大頭貼清楚、有代表性' },
      { id: 'front-3', label: '封面照片能看出品牌或商品' },
      { id: 'front-4', label: '關於欄位有完整填寫' },
      { id: 'front-5', label: '有寫出品牌地點、服務地區或出攤資訊' }
    ]
  },
  {
    id: 'trust',
    title: '二、品牌信任感健檢',
    subtitle: '你的粉專有沒有讓人覺得真實、安心、值得購買。',
    items: [
      { id: 'trust-1', label: '有一篇品牌介紹文' },
      { id: 'trust-2', label: '有清楚的商品照片或服務照片' },
      { id: 'trust-3', label: '有至少 3 篇近期貼文' },
      { id: 'trust-4', label: '有顧客回饋、購買紀錄或現場互動畫面' },
      { id: 'trust-5', label: '內容讓人看得出你的特色或用心' }
    ]
  },
  {
    id: 'contact',
    title: '三、顧客聯絡動線健檢',
    subtitle: '客人有興趣之後，知不知道下一步要怎麼找你。',
    items: [
      { id: 'contact-1', label: '有開啟 Messenger' },
      { id: 'contact-2', label: '有設定基本自動回覆' },
      { id: 'contact-3', label: '有清楚寫出私訊、預訂或購買方式' },
      { id: 'contact-4', label: '有留下 LINE、電話或其他聯絡方式' },
      { id: 'contact-5', label: '有寫出下一次擺攤時間或購買地點' }
    ]
  }
];

function getLevel(score: number) {
  if (score >= 12) {
    return {
      title: '粉專門面完成型',
      tone: '你的粉專基礎已經不錯，客人點進來大致可以知道你是誰、賣什麼、怎麼聯絡你。',
      advice: ['開始規劃每週固定發文節奏', '分享商品製作過程與品牌故事', '把市集預告、顧客回饋、商品介紹做成固定內容']
    };
  }
  if (score >= 8) {
    return {
      title: '粉專待整理型',
      tone: '你的粉專已經有基本樣子，但還有一些地方會讓客人看不太懂，或是不知道怎麼購買。',
      advice: ['先補一篇品牌介紹文', '整理清楚的商品或服務照片', '把私訊、預訂或購買方式寫清楚']
    };
  }
  if (score >= 4) {
    return {
      title: '粉專半成品型',
      tone: '你的粉專目前像是有開店，但還沒整理好門面。客人可能會有興趣，但還不一定敢私訊。',
      advice: ['更換清楚的大頭貼與封面', '補完整關於欄位', '發一篇品牌介紹文與一篇購買資訊文']
    };
  }
  return {
    title: '粉專剛開店型',
    tone: '你的粉專目前還在起步階段。先不用急著追流量，把基本門面整理好，客人才會願意停下來看。',
    advice: ['讓人知道你是誰', '讓人知道你賣什麼', '讓人知道怎麼找你或去哪裡買']
  };
}

export default function Home() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [brandName, setBrandName] = useState('');
  const [platformUrl, setPlatformUrl] = useState('');

  const score = useMemo(() => Object.values(checked).filter(Boolean).length, [checked]);
  const level = getLevel(score);

  const sectionScore = (section: Section) => section.items.filter((item) => checked[item.id]).length;
  const percent = Math.round((score / 15) * 100);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => {
    setChecked({});
    setBrandName('');
    setPlatformUrl('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="container">
      <section className="hero">
        <div className="card">
          <span className="badge">東東社群工具箱｜初階班</span>
          <h1>FB 粉專基礎健檢表</h1>
          <p className="lead">你的粉專看起來像不像一間可以讓客人安心走進來的店？打開自己的 Facebook 粉絲專頁，花 3 分鐘完成 15 項檢查。</p>
          <div className="ctaRow">
            <a href="#check" className="btn">開始健檢</a>
            <button className="btn secondary" onClick={() => window.print()}>列印結果</button>
          </div>
        </div>
        <div className="card scorePreview">
          <p className="small">目前總分</p>
          <div className="num">{score}<span className="small"> / 15</span></div>
          <div className="progress" aria-label="目前分數進度">
            <span style={{ width: `${percent}%` }} />
          </div>
          <h2>{level.title}</h2>
          <p>{level.tone}</p>
        </div>
      </section>

      <section className="card" style={{ marginBottom: 20 }}>
        <h2>課堂使用方式</h2>
        <p>老師可以請學員掃 QR Code 打開本工具，兩兩互看粉專 30 秒，再回答三件事：看得懂你賣什麼嗎？知道怎麼買嗎？會想繼續滑嗎？</p>
        <div className="formGrid">
          <input className="input" placeholder="品牌名稱，例如：小日子手作甜點" value={brandName} onChange={(e) => setBrandName(e.target.value)} />
          <input className="input" placeholder="FB 粉專連結，可選填" value={platformUrl} onChange={(e) => setPlatformUrl(e.target.value)} />
        </div>
      </section>

      <div id="check" className="grid">
        {sections.map((section) => (
          <section className="card" key={section.id}>
            <div className="sectionTitle">
              <div>
                <h3>{section.title}</h3>
                <p className="small">{section.subtitle}</p>
              </div>
              <strong>{sectionScore(section)} / 5</strong>
            </div>
            <div className="checkGroup">
              {section.items.map((item) => (
                <label className="checkItem" key={item.id}>
                  <input type="checkbox" checked={Boolean(checked[item.id])} onChange={() => toggle(item.id)} />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="card result">
        <p className="small">{brandName ? `${brandName} 的健檢結果` : '你的健檢結果'}</p>
        <div className="resultTitle">{score} / 15｜{level.title}</div>
        <p>{level.tone}</p>
        <div className="advice">
          {level.advice.map((item, index) => (
            <div className="adviceItem" key={item}><strong>建議 {index + 1}：</strong>{item}</div>
          ))}
        </div>
        <div className="ctaRow">
          <a className="btn" href="https://line.me/ti/p/@yourlineid" target="_blank" rel="noreferrer">加 LINE 預約社群健診</a>
          <button className="btn secondary" onClick={() => window.print()}>列印／另存 PDF</button>
          <button className="btn secondary" onClick={reset}>重新健檢</button>
        </div>
        {platformUrl && <p className="small" style={{ marginTop: 14 }}>粉專連結：{platformUrl}</p>}
      </section>

      <p className="footerNote">© 東東社群工具箱｜FB 社群行銷初階班使用</p>
    </main>
  );
}
