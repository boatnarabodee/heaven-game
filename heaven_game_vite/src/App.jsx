import React, { useEffect, useRef, useState } from "react";

const BOARD_SIZE = 80;

const DANGER_CARDS = [
  { id: 1, text: "ทำความดี 1 อย่าง เช่น ช่วยเพื่อน 1 ครั้ง" },
  { id: 2, text: "ภาวนา 1 นาที ต่อหน้ากัน 1 ครั้ง" },
  { id: 3, text: "ช่วยเก็บของเล่น 1 ครั้ง" },
  { id: 4, text: "ร้องเพลงฮัมเพลงสั้นๆ 15 วินาที" }
];

const QUESTION_CARDS = [
  { id: 1, text: "ศีลอภัยบาปคืออะไร?" },
  { id: 2, text: "พระจิตเจ้าคือใคร?" },
  { id: 3, text: "ศีลศักดิ์สิทธิ์มีกี่อย่าง?" },
  { id: 4, text: "การสารภาพหมายถึงอะไร?" }
];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function App() {
  const [players, setPlayers] = useState([]);
  const [positions, setPositions] = useState({});
  const [current, setCurrent] = useState(0);
  const [logs, setLogs] = useState([]);
  const [dangerDeck, setDangerDeck] = useState(() => shuffle(DANGER_CARDS));
  const [questionDeck, setQuestionDeck] = useState(() => shuffle(QUESTION_CARDS));
  const [openCard, setOpenCard] = useState(null);
  const [diceRolling, setDiceRolling] = useState(false);
  const diceAudio = useRef(null);
  const cardAudio = useRef(null);
  const winAudio = useRef(null);

  useEffect(()=>{
    diceAudio.current = new Audio('/sounds/dice-roll.wav');
    cardAudio.current = new Audio('/sounds/card-flip.wav');
    winAudio.current = new Audio('/sounds/win.wav');
  },[]);

  useEffect(() => {
    if (players.length === 0) {
      addPlayer('เด็ก A');
      addPlayer('เด็ก B');
    }
    // eslint-disable-next-line
  }, []);

  function addPlayer(name) {
    const finalName = name || `ผู้เล่น ${players.length + 1}`;
    setPlayers((p) => [...p, finalName]);
    setPositions((pos) => ({ ...pos, [finalName]: 0 }));
  }

  function drawDangerCard() {
    if (dangerDeck.length === 0) setDangerDeck(shuffle(DANGER_CARDS));
    const [card, ...rest] = dangerDeck;
    setDangerDeck(rest);
    cardAudio.current?.play();
    setOpenCard({ type: '!', card });
    return card;
  }

  function drawQuestionCard() {
    if (questionDeck.length === 0) setQuestionDeck(shuffle(QUESTION_CARDS));
    const [card, ...rest] = questionDeck;
    setQuestionDeck(rest);
    cardAudio.current?.play();
    setOpenCard({ type: '?', card });
    return card;
  }

  function handleAnswerCorrect() {
    setLogs((l) => [`ผู้เล่นตอบถูก`, ...l]);
    setOpenCard(null);
  }
  function handleAnswerWrong() {
    setLogs((l) => [`ผู้เล่นตอบผิด ต้องพลาดตาของตัวเอง 1 รอบ`, ...l]);
    setOpenCard(null);
  }

  function rollDice() {
    if (players.length === 0) return;

    const player = players[current];
    const lastLogs = logs[0] || '';
    if (lastLogs.includes('ต้องพลาดตาของตัวเอง') && lastLogs.includes(player)) {
      setLogs((l)=>[`${player} พลาดตา (ไม่ทอย)`, ...l]);
      setCurrent((c)=> (c+1) % players.length);
      return;
    }

    setDiceRolling(true);
    diceAudio.current?.play();
    const roll = Math.floor(Math.random() * 6) + 1;

    setTimeout(()=>{
      setDiceRolling(false);
      let newPos = positions[player] + roll;
      if (newPos > BOARD_SIZE) newPos = BOARD_SIZE;
      setPositions((p)=>({ ...p, [player]: newPos }));

      let log = `${player} ทอยได้ ${roll} → ช่อง ${newPos}`;

      if (newPos % 7 === 0) {
        log += ' พบเครื่องหมาย ! (หยิบการ์ด)';
        setLogs((l)=>[log, ...l]);
        drawDangerCard();
      } else if (newPos % 5 === 0) {
        log += ' พบเครื่องหมาย ? (หยิบการ์ดถาม)';
        setLogs((l)=>[log, ...l]);
        drawQuestionCard();
      } else if (newPos === BOARD_SIZE) {
        setLogs((l)=>[`${player} ถึงเส้นชัย!`, ...l]);
        winAudio.current?.play();
      } else {
        setLogs((l)=>[log, ...l]);
      }

      setCurrent((c)=> (c+1) % players.length);
    }, 900);
  }

  function closeCardModal() {
    setOpenCard(null);
  }

  return (
    <div className="app">
      <header>
        <h1>เกมบันไดสวรรค์ (Vite)</h1>
      </header>

      <main>
        <section className="board-area">
          <div className="board-container">
            <img src="/board.png" alt="board" className="board-img" />
            <div className="players-box">
              {players.map((p)=> (
                <div key={p} className="player-item">{p}: {positions[p]}</div>
              ))}
            </div>
          </div>

          <div className="controls">
            <button onClick={rollDice} disabled={diceRolling}>{diceRolling ? 'กำลังทอย...' : 'ทอยลูกเต๋า'}</button>
            <div>ผู้เล่นปัจจุบัน: {players[current]}</div>
            <div className="add-player">
              <input id="nameInput" placeholder="ชื่อตัวเดิน" />
              <button onClick={()=>{ const v = document.getElementById('nameInput').value; if (v) addPlayer(v); }}>เพิ่มผู้เล่น</button>
            </div>
          </div>
        </section>

        <section className="logs">
          <h3>กิจกรรมย้อนหลัง</h3>
          <ul>
            {logs.map((l,i)=> <li key={i}>{l}</li>)}
          </ul>
        </section>
      </main>

      {openCard && (
        <div className="modal">
          <div className="modal-content">
            <h3>การ์ด {openCard.type}</h3>
            <p>{openCard.card.text}</p>
            {openCard.type === '?' ? (
              <div className="modal-actions">
                <button className="wrong" onClick={()=>{ handleAnswerWrong(); closeCardModal(); }}>ตอบไม่ได้</button>
                <button className="correct" onClick={()=>{ handleAnswerCorrect(); closeCardModal(); }}>ตอบถูก</button>
              </div>
            ) : (
              <div className="modal-actions">
                <button onClick={()=>{ setLogs((l)=>[`ทำกิจกรรม: ${openCard.card.text}`, ...l]); closeCardModal(); }}>ทำแล้ว</button>
              </div>
            )}
          </div>
        </div>
      )}

      <footer>
        <p>หมายเหตุ: นี่คือโปรเจกต์ตัวอย่าง — ถ้าต้องการฟีเจอร์เพิ่มเติมแจ้งได้</p>
      </footer>
    </div>
  );
}
