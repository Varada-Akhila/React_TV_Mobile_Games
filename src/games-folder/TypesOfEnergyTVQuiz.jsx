import React, { useState, useEffect } from "react";
import EnergyVideo from "../assets/types_of_energy.mp4";

/* ==========================================================
                    QUIZ SETTINGS
========================================================== */

const QUESTIONS_PER_ATTEMPT = 15;

const HISTORY_KEY = "energyQuizHistory";

/* ==========================================================
                    HELPER FUNCTIONS
========================================================== */

const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const generateOptions = (correctAnswer, bank) => {
  const options = [correctAnswer];
  while (options.length < 4) {
    const random =
      bank[Math.floor(Math.random() * bank.length)].answer;
    if (!options.includes(random)) options.push(random);
  }
  return shuffleArray(options);
};

const getPerformanceText = (score) => {
  if (score === QUESTIONS_PER_ATTEMPT) return "🏆 Energy Master!";
  if (score >= 13) return "⭐⭐⭐ Excellent!";
  if (score >= 10) return "⭐⭐ Great Job!";
  if (score >= 7) return "⭐ Good!";
  return "💪 Keep Learning!";
};

/* ==========================================================
                TYPES OF ENERGY QUESTION BANK
========================================================== */

const ENERGY_QUESTIONS = [
  { question:"Which is the main natural source of light energy?", options:["Moon","Sun","Stars","Lightning"], answer:"Sun" },
  { question:"Which energy helps us see objects around us?", options:["Heat Energy","Sound Energy","Light Energy","Chemical Energy"], answer:"Light Energy" },
  { question:"Plants use sunlight to make their own ____.", options:["Water","Food","Air","Heat"], answer:"Food" },
  { question:"Which device produces light using electricity?", options:["Fan","Bulb","Speaker","Bicycle"], answer:"Bulb" },
  { question:"Which energy makes objects warm?", options:["Heat Energy","Light Energy","Sound Energy","Wind Energy"], answer:"Heat Energy" },
  { question:"Which appliance is mainly used to cook food using heat?", options:["Television","Oven","Fan","Computer"], answer:"Oven" },
  { question:"Which is a common source of heat energy?", options:["Fire","Ice","Moon","Mirror"], answer:"Fire" },
  { question:"Heat energy can be used to ____ water.", options:["Freeze","Boil","Hide","Cool"], answer:"Boil" },
  { question:"Which season usually needs heaters?", options:["Summer","Winter","Spring","Rainy"], answer:"Winter" },
  { question:"Objects produce sound when they ____.", options:["Sleep","Vibrate","Freeze","Melt"], answer:"Vibrate" },
  { question:"Which musical instrument produces sound energy?", options:["Drum","Table","Chair","Bottle"], answer:"Drum" },
  { question:"Birds communicate using which energy?", options:["Light Energy","Sound Energy","Heat Energy","Chemical Energy"], answer:"Sound Energy" },
  { question:"Which device is used to play music?", options:["Speaker","Fan","Bulb","Mirror"], answer:"Speaker" },
  { question:"Which energy powers a television?", options:["Wind Energy","Electrical Energy","Solar Energy","Mechanical Energy"], answer:"Electrical Energy" },
  { question:"Which household appliance uses electricity?", options:["Refrigerator","Notebook","Pencil","Book"], answer:"Refrigerator" },
  { question:"Mobile phones need ____ energy to work.", options:["Electrical Energy","Wind Energy","Water Energy","Sound Energy"], answer:"Electrical Energy" },
  { question:"A fan converts electrical energy into ____ energy.", options:["Mechanical Energy","Chemical Energy","Solar Energy","Nuclear Energy"], answer:"Mechanical Energy" },
  { question:"Mechanical energy is the energy of ____.", options:["Moving Objects","Food","Light","Sound"], answer:"Moving Objects" },
  { question:"Which vehicle uses mechanical energy while moving?", options:["Car","Tree","Rock","Cloud"], answer:"Car" },
  { question:"Which of these has mechanical energy?", options:["Moving Bicycle","Sleeping Cat","Stone","Book"], answer:"Moving Bicycle" },
  { question:"Food stores which type of energy?", options:["Chemical Energy","Light Energy","Heat Energy","Sound Energy"], answer:"Chemical Energy" },
  { question:"Our body gets energy from ____.", options:["Food","Water Only","Air Only","Moonlight"], answer:"Food" },
  { question:"Batteries store which type of energy?", options:["Chemical Energy","Mechanical Energy","Light Energy","Sound Energy"], answer:"Chemical Energy" },
  { question:"Petrol stores which energy?", options:["Chemical Energy","Wind Energy","Solar Energy","Sound Energy"], answer:"Chemical Energy" },
  { question:"Solar energy comes from the ____.", options:["Moon","Sun","Earth","Wind"], answer:"Sun" },
  { question:"Solar panels convert sunlight into ____.", options:["Electricity","Sound","Ice","Smoke"], answer:"Electricity" },
  { question:"Which energy source is renewable?", options:["Solar Energy","Coal","Petrol","Diesel"], answer:"Solar Energy" },
  { question:"Wind turbines use ____ to generate electricity.", options:["Moving Air","Coal","Petrol","Wood"], answer:"Moving Air" },
  { question:"Hydroelectric power uses ____.", options:["Flowing Water","Sand","Coal","Smoke"], answer:"Flowing Water" },
  { question:"Which of these is clean energy?", options:["Wind Energy","Coal","Diesel","Petrol"], answer:"Wind Energy" },
  { question:"Which energy source never runs out naturally?", options:["Renewable Energy","Coal","Oil","Natural Gas"], answer:"Renewable Energy" },
  { question:"Which of these is NOT a renewable energy source?", options:["Coal","Solar Energy","Wind Energy","Hydroelectric Energy"], answer:"Coal" },
  { question:"Natural gas is a ____ energy source.", options:["Non-Renewable","Renewable","Solar","Wind"], answer:"Non-Renewable" },
  { question:"Coal takes ____ to form.", options:["Millions of Years","One Year","One Month","One Week"], answer:"Millions of Years" },
  { question:"Why should we save energy?", options:["To Protect the Environment","To Waste Electricity","To Increase Pollution","No Reason"], answer:"To Protect the Environment" },
  { question:"Which action helps save electricity?", options:["Switch Off Lights","Keep Lights On","Leave TV Running","Charge All Day"], answer:"Switch Off Lights" },
  { question:"LED bulbs use ____ electricity.", options:["Less","More","Double","Unlimited"], answer:"Less" },
  { question:"Which is better for short distances?", options:["Walking","Driving Alone","Flying","Using a Generator"], answer:"Walking" },
  { question:"Riding a bicycle helps save ____.", options:["Energy","Water","Food","Paper"], answer:"Energy" },
  { question:"Which appliance should be turned off when not in use?", options:["Television","Tree","Book","Chair"], answer:"Television" },
  { question:"The Sun provides Earth with ____ energy every day.", options:["Enormous","Very Little","No","Negative"], answer:"Enormous" },
  { question:"Wind turbines produce electricity without causing much ____.", options:["Pollution","Rain","Sunlight","Noise"], answer:"Pollution" },
  { question:"Flowing water is used to produce ____ energy.", options:["Hydroelectric","Chemical","Sound","Heat"], answer:"Hydroelectric" },
  { question:"Every movement of your body uses ____.", options:["Energy","Water","Air","Light"], answer:"Energy" },
  { question:"Food gives our body ____ energy.", options:["Chemical","Heat","Light","Sound"], answer:"Chemical" },
  { question:"Which energy is stored in wood?", options:["Chemical Energy","Electrical Energy","Sound Energy","Mechanical Energy"], answer:"Chemical Energy" },
  { question:"A moving train mainly has ____ energy.", options:["Mechanical Energy","Light Energy","Heat Energy","Chemical Energy"], answer:"Mechanical Energy" },
  { question:"Which energy is used by a flashlight?", options:["Electrical Energy","Wind Energy","Water Energy","Nuclear Energy"], answer:"Electrical Energy" },
  { question:"The Sun is a natural source of ____ energy.", options:["Light and Heat","Sound","Mechanical","Chemical"], answer:"Light and Heat" },
  { question:"Which object uses electricity to keep food cold?", options:["Refrigerator","Fan","Speaker","Clock"], answer:"Refrigerator" },
  { question:"Which energy source helps reduce air pollution?", options:["Solar Energy","Coal","Petrol","Diesel"], answer:"Solar Energy" },
  { question:"A dam is mainly used to produce which type of electricity?", options:["Hydroelectric","Solar","Wind","Nuclear"], answer:"Hydroelectric" },
  { question:"Which of these is powered directly by the wind?", options:["Wind Turbine","Battery","Bulb","Television"], answer:"Wind Turbine" },
  { question:"Which energy source is best on a sunny day?", options:["Solar Energy","Coal","Diesel","Petrol"], answer:"Solar Energy" },
  { question:"What does a solar panel collect?", options:["Sunlight","Rainwater","Air","Smoke"], answer:"Sunlight" },
  { question:"Wind is created by moving ____.", options:["Air","Water","Sand","Clouds"], answer:"Air" },
  { question:"Electricity from wind is considered ____.", options:["Clean Energy","Dirty Energy","Waste Energy","Stored Energy"], answer:"Clean Energy" },
  { question:"Which of these is an example of electrical equipment?", options:["Laptop","Rock","Tree","Bottle"], answer:"Laptop" },
  { question:"Which energy makes a ceiling fan rotate?", options:["Mechanical Energy","Chemical Energy","Solar Energy","Sound Energy"], answer:"Mechanical Energy" },
  { question:"Which of these is the best example of renewable energy?", options:["Wind Energy","Coal","Oil","Natural Gas"], answer:"Wind Energy" },
  { question:"Which form of energy is produced by lightning?", options:["Electrical Energy","Chemical Energy","Mechanical Energy","Sound Energy"], answer:"Electrical Energy" },
  { question:"A toaster mainly converts electrical energy into?", options:["Heat Energy","Light Energy","Sound Energy","Wind Energy"], answer:"Heat Energy" },
  { question:"Which energy allows us to hear music?", options:["Sound Energy","Heat Energy","Light Energy","Chemical Energy"], answer:"Sound Energy" },
  { question:"A burning candle produces?", options:["Light and Heat Energy","Mechanical Energy","Wind Energy","Chemical Energy Only"], answer:"Light and Heat Energy" },
  { question:"Which energy is responsible for a moving airplane?", options:["Mechanical Energy","Chemical Energy","Light Energy","Sound Energy"], answer:"Mechanical Energy" },
  { question:"Fuel inside an airplane stores?", options:["Chemical Energy","Electrical Energy","Solar Energy","Sound Energy"], answer:"Chemical Energy" },
  { question:"Which renewable source works best in windy places?", options:["Wind Energy","Solar Energy","Coal","Oil"], answer:"Wind Energy" },
  { question:"Solar panels work best during?", options:["Sunny Day","Night","Heavy Rain","Snowstorm"], answer:"Sunny Day" },
  { question:"Which energy source produces electricity using flowing rivers?", options:["Hydroelectric Energy","Wind Energy","Coal Energy","Nuclear Energy"], answer:"Hydroelectric Energy" },
  { question:"Which of these is a fossil fuel?", options:["Coal","Wind","Sunlight","Water"], answer:"Coal" },
  { question:"Which energy source creates the least pollution?", options:["Solar Energy","Diesel","Coal","Petrol"], answer:"Solar Energy" },
  { question:"Which energy is stored inside food before we eat it?", options:["Chemical Energy","Heat Energy","Mechanical Energy","Sound Energy"], answer:"Chemical Energy" },
  { question:"Running is an example of using?", options:["Mechanical Energy","Light Energy","Wind Energy","Solar Energy"], answer:"Mechanical Energy" },
  { question:"A loudspeaker converts electrical energy into?", options:["Sound Energy","Heat Energy","Chemical Energy","Wind Energy"], answer:"Sound Energy" },
  { question:"Which household item stores chemical energy?", options:["Battery","Bulb","Mirror","Fan"], answer:"Battery" },
  { question:"The energy from the Sun reaches Earth as?", options:["Light and Heat","Sound","Mechanical","Chemical"], answer:"Light and Heat" },
  { question:"What helps wind turbines rotate?", options:["Moving Air","Flowing Water","Coal","Sunlight"], answer:"Moving Air" },
  { question:"Which energy source is available only during the daytime?", options:["Solar Energy","Wind Energy","Hydroelectric Energy","Chemical Energy"], answer:"Solar Energy" },
  { question:"Hydroelectric plants are usually built near?", options:["Dams","Deserts","Forests","Mountains Only"], answer:"Dams" },
  { question:"Which device uses electricity to cool a room?", options:["Air Conditioner","Drum","Bicycle","Campfire"], answer:"Air Conditioner" },
  { question:"Which energy helps a microwave oven cook food?", options:["Electrical Energy","Wind Energy","Solar Energy","Mechanical Energy"], answer:"Electrical Energy" },
  { question:"Which source of energy is completely natural?", options:["Sun","Battery","Generator","Petrol"], answer:"Sun" },
  { question:"Which of these is NOT a source of energy?", options:["Plastic Spoon","Sun","Wind","Water"], answer:"Plastic Spoon" },
  { question:"Energy can neither be created nor destroyed. It can only be?", options:["Converted","Lost","Hidden","Broken"], answer:"Converted" },
  { question:"Which energy transformation happens in a torch?", options:["Chemical to Electrical to Light","Heat to Wind","Light to Sound","Mechanical to Chemical"], answer:"Chemical to Electrical to Light" },
  { question:"Which energy transformation happens in a fan?", options:["Electrical to Mechanical","Heat to Chemical","Solar to Wind","Mechanical to Light"], answer:"Electrical to Mechanical" },
  { question:"Which renewable energy source uses large rotating blades?", options:["Wind Energy","Solar Energy","Hydroelectric Energy","Geothermal Energy"], answer:"Wind Energy" },
  { question:"Which type of energy is found in moving water?", options:["Hydroelectric Energy","Chemical Energy","Light Energy","Heat Energy"], answer:"Hydroelectric Energy" },
  { question:"Saving electricity helps reduce?", options:["Pollution","Rain","Sunlight","Gravity"], answer:"Pollution" },
  { question:"Which action is best for protecting the environment?", options:["Use Renewable Energy","Waste Electricity","Burn More Coal","Leave Lights On"], answer:"Use Renewable Energy" },
  { question:"Which energy source is available almost every sunny day?", options:["Solar Energy","Coal","Diesel","Petrol"], answer:"Solar Energy" },
  { question:"Which type of energy is produced by a ringing bell?", options:["Sound Energy","Heat Energy","Chemical Energy","Light Energy"], answer:"Sound Energy" },
  { question:"The Sun provides both ____ and heat energy.", options:["Light","Wind","Water","Mechanical"], answer:"Light" },
  { question:"Which device converts sunlight into electricity?", options:["Solar Panel","Battery","Generator","Motor"], answer:"Solar Panel" },
  { question:"Which of these is a renewable source of energy?", options:["Hydroelectric Energy","Coal","Oil","Natural Gas"], answer:"Hydroelectric Energy" },
  { question:"Which fuel is commonly used in many power plants?", options:["Coal","Sunlight","Wind","Water"], answer:"Coal" },
  { question:"Which energy source helps generate electricity without burning fuel?", options:["Wind Energy","Diesel","Petrol","Coal"], answer:"Wind Energy" },
  { question:"Which energy source is best for reducing greenhouse gases?", options:["Renewable Energy","Coal","Oil","Natural Gas"], answer:"Renewable Energy" },
  { question:"Which of these stores chemical energy?", options:["Wood","Glass","Stone","Water"], answer:"Wood" },
  { question:"A moving fan blade has which type of energy?", options:["Mechanical Energy","Chemical Energy","Light Energy","Solar Energy"], answer:"Mechanical Energy" },
  { question:"Which energy source is produced by moving water?", options:["Hydroelectric Energy","Solar Energy","Wind Energy","Chemical Energy"], answer:"Hydroelectric Energy" },
  { question:"Turning off unused appliances helps save?", options:["Energy","Rain","Air","Sunlight"], answer:"Energy" },
  { question:"Which appliance converts electrical energy into light?", options:["Light Bulb","Bicycle","Drum","Book"], answer:"Light Bulb" },
  { question:"Which type of energy is found in petrol?", options:["Chemical Energy","Mechanical Energy","Heat Energy","Light Energy"], answer:"Chemical Energy" },
  { question:"Which natural resource powers wind turbines?", options:["Wind","Coal","Petrol","Oil"], answer:"Wind" },
  { question:"Which energy source is considered environmentally friendly?", options:["Solar Energy","Coal","Diesel","Petrol"], answer:"Solar Energy" },
  { question:"Which of these produces heat for cooking?", options:["Gas Stove","Television","Laptop","Speaker"], answer:"Gas Stove" },
  { question:"Which energy source is unlimited compared to fossil fuels?", options:["Renewable Energy","Coal","Oil","Natural Gas"], answer:"Renewable Energy" },
  { question:"Which object changes chemical energy into electrical energy?", options:["Battery","Mirror","Stone","Bottle"], answer:"Battery" },
  { question:"What is the main purpose of saving energy?", options:["Protect the Earth","Increase Pollution","Waste Resources","Use More Fuel"], answer:"Protect the Earth" },
  { question:"Which energy source is best for future generations?", options:["Renewable Energy","Coal","Petrol","Diesel"], answer:"Renewable Energy" },
  { question:"Which type of energy helps us communicate by speaking?", options:["Sound Energy","Mechanical Energy","Chemical Energy","Light Energy"], answer:"Sound Energy" },
  { question:"Which energy source is produced naturally by the Sun?", options:["Solar Energy","Coal Energy","Oil Energy","Gas Energy"], answer:"Solar Energy" },
  { question:"Which of these is an example of conserving energy?", options:["Turning Off Lights","Leaving Fans On","Keeping TV Running","Wasting Electricity"], answer:"Turning Off Lights" },
  { question:"Which energy is used when riding a bicycle?", options:["Mechanical Energy","Sound Energy","Chemical Energy","Light Energy"], answer:"Mechanical Energy" },
  { question:"Which renewable source uses flowing rivers?", options:["Hydroelectric Energy","Coal","Petrol","Natural Gas"], answer:"Hydroelectric Energy" },
  { question:"What should we do to protect natural resources?", options:["Use Energy Wisely","Waste Electricity","Burn More Fuel","Leave Lights On"], answer:"Use Energy Wisely" },
  { question:"Which source of energy is the cleanest?", options:["Solar Energy","Coal","Oil","Diesel"], answer:"Solar Energy" },
  { question:"Energy is important because it helps us ____.", options:["Do Work","Sleep Forever","Stop Movement","Make Nothing"], answer:"Do Work" },
  { question:"Which statement is true about energy?", options:["Energy is essential for everyday life","Energy is only used in factories","Only electricity is energy","Energy is not useful"], answer:"Energy is essential for everyday life" },
];
export default function TypesOfEnergyQuiz() {
/* ==========================================================
                        SCREEN STATES
========================================================== */
const [videoEnded, setVideoEnded] = useState(false);
const [startQuiz, setStartQuiz] = useState(false);
const [quizCompleted, setQuizCompleted] = useState(false);
/* ==========================================================
                        QUIZ STATES
========================================================== */
const [questions, setQuestions] = useState([]);
const [currentQuestion, setCurrentQuestion] = useState(0);
const [options, setOptions] = useState([]);
const [selectedOption, setSelectedOption] = useState(0);
const [score, setScore] = useState(0);
const [message, setMessage] = useState("");
/* ==========================================================
                      HISTORY STATE
========================================================== */
const [scoreHistory, setScoreHistory] = useState(JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"));
/* ==========================================================
                  CURRENT QUESTION
========================================================== */
const current = questions[currentQuestion];
/* ==========================================================
                    BEGIN QUIZ
========================================================== */

const beginQuiz = () => {

  // Shuffle all questions
  const shuffled = shuffleArray(ENERGY_QUESTIONS);
  // Select only 15 questions
  const selectedQuestions = shuffled.slice(0,QUESTIONS_PER_ATTEMPT);
  // Store questions
  setQuestions(selectedQuestions);
  // Generate options for first question
  setOptions(generateOptions(selectedQuestions[0].answer,ENERGY_QUESTIONS));
  // Reset quiz states
  setCurrentQuestion(0);
  setSelectedOption(0);
  setScore(0);
  setMessage("");
  // Open Quiz Screen
  setQuizCompleted(false);
  setStartQuiz(true);
};

/* ==========================================================
                    NEXT QUESTION
========================================================== */

const moveToNextQuestion = (selectedAnswer) => {
  const question = questions[currentQuestion];
  const isCorrect =selectedAnswer === question.answer;
  const updatedScore =isCorrect ? score + 1 : score;
  if (isCorrect) {
    setScore(updatedScore);
    setMessage("✅ Correct!");
  } else {
    setMessage(`❌ Correct Answer: ${question.answer}`);
  }
  setTimeout(() => {
    const nextQuestion =
      currentQuestion + 1;

    /* ===========================
          QUIZ COMPLETED
    =========================== */

    if (nextQuestion >=QUESTIONS_PER_ATTEMPT) {
      const history = [
        {
          score: updatedScore,
          total: QUESTIONS_PER_ATTEMPT,
          percentage: Math.round((updatedScore /QUESTIONS_PER_ATTEMPT) *100),
          date:
            new Date().toLocaleString(),
        },
        ...scoreHistory,
      ];
      setScoreHistory(history);
      localStorage.setItem(HISTORY_KEY,JSON.stringify(history));
      setQuizCompleted(true);
      return;
    }
    /* ===========================
        LOAD NEXT QUESTION
    =========================== */
    setCurrentQuestion(nextQuestion);
    setOptions(generateOptions(questions[nextQuestion].answer,ENERGY_QUESTIONS));
    setSelectedOption(0);
    setMessage("");
  }, 1200);

};
/* ==========================================================
                TV REMOTE + MOBILE CONTROLS
========================================================== */

useEffect(() => {
  const handleKeyDown = (e) => {
    /* ===========================
          START QUIZ
    =========================== */

    if (videoEnded && !startQuiz) {
      if (e.key === "Enter") {
        beginQuiz();
      }
      return;
    }
    /* ===========================
          QUIZ CONTROLS
    =========================== */
    if (startQuiz && !quizCompleted) {
      if (e.key === "ArrowUp") {
        setSelectedOption((prev) => prev === 0 ? options.length - 1 : prev - 1);
      }
      if (e.key === "ArrowDown") {
        setSelectedOption((prev) => prev === options.length - 1 ? 0 : prev + 1);
      }
      if (e.key === "ArrowLeft") {
        setSelectedOption((prev) => prev === 0 ? options.length - 1 : prev - 1);
      }
      if (e.key === "ArrowRight") {
        setSelectedOption((prev) => prev === options.length - 1 ? 0 : prev + 1);
      }
      if (e.key === "Enter") {
        moveToNextQuestion(options[selectedOption]);
      }
    }

    /* ===========================
        RESULT SCREEN
    =========================== */

    if (quizCompleted) {
      if (e.key === "Enter") {
        beginQuiz();
      }
    }
  };

  window.addEventListener("keydown",handleKeyDown);
  return () =>
    window.removeEventListener("keydown",handleKeyDown);
}, [videoEnded,startQuiz,quizCompleted,selectedOption,options,currentQuestion,questions,score,]);

/* ==========================================================
                MOBILE TOUCH SUPPORT
========================================================== */

const handleOptionClick = (index) => {
  if (!startQuiz) return;
  if (quizCompleted) return;
  setSelectedOption(index);
  setTimeout(() => {
    moveToNextQuestion(options[index]);
  }, 180);
};

/* ==========================================================
                    VIDEO SCREEN
========================================================== */

if (!videoEnded) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:"linear-gradient(135deg,#020617,#0f172a,#1e3a8a)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding:"clamp(10px,3vw,20px)",
      }}
    >
      {/* Animated Background Glow */}
      <div style={{position: "absolute",inset: 0,background:"radial-gradient(circle at 20% 20%,rgba(250,204,21,.18),transparent 35%),radial-gradient(circle at 80% 30%,rgba(59,130,246,.18),transparent 35%),radial-gradient(circle at 50% 85%,rgba(34,197,94,.18),transparent 40%)",}}/>
      {/* Floating Energy Icons */}
      <div style={{position:"absolute",top:"4%",left:"4%",fontSize:"70px"}}>☀️</div>
      <div style={{position:"absolute",top:"8%",right:"5%",fontSize:"65px"}}>⚡</div>
      <div style={{position:"absolute",bottom:"7%",left:"6%",fontSize:"65px"}}>🌊</div>
      <div style={{position:"absolute",bottom:"8%",right:"6%",fontSize:"65px"}}>💨</div>
      <div style={{position:"absolute",top:"45%",left:"3%",fontSize:"55px"}}>🔋</div>
      <div style={{position:"absolute",top:"45%",right:"3%",fontSize:"55px"}}>💡</div>
      {/* Skip Button */}
      <div
        onClick={() => setVideoEnded(true)}
        style={{
          position:"absolute",
          top:"35px",
          right:"35px",
          zIndex:100,
          padding:"18px 34px",
          borderRadius:"18px",
          background:"linear-gradient(135deg,#f59e0b,#f97316)",
          color:"#fff",
          fontSize:"24px",
          fontWeight:"800",
          cursor:"pointer",
          boxShadow:"0 0 25px rgba(249,115,22,.7)",
          border:"2px solid rgba(255,255,255,.2)"
        }}
      >
        ⏭ Skip Video
      </div>
      {/* Video Container */}
      <div
        style={{
          width:"96%",
          width:"100%",
          maxWidth:"min(1500px,96vw)",
          position:"relative",
          zIndex:10,
        }}
      >       
       <video
          autoPlay
          controls
          playsInline
          onEnded={() => setVideoEnded(true)}
          style={{
            width: "100%",
            maxHeight:"min(90vh,700px)",
            borderRadius: "28px",
            border: "4px solid rgba(255,255,255,.15)",
            boxShadow:"0 0 45px rgba(59,130,246,.45),0 0 80px rgba(250,204,21,.18)",
            background: "#000",
          }}
        >
          <source src={EnergyVideo} type="video/mp4"/>
          {/* Your browser does not support the video tag. */}
        </video>
      </div>
    </div>
  );

}
/* ==========================================================
                    START QUIZ SCREEN
========================================================== */
if (!startQuiz) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:"linear-gradient(135deg,#020617,#0f172a,#1e3a8a,#065f46)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "25px",
        fontFamily: "Poppins,sans-serif",
      }}
    >
      {/* Background Glow */}

      <div
        style={{
          position:"absolute",
          inset:0,
          background:"radial-gradient(circle at 20% 20%,rgba(250,204,21,.15),transparent 35%),radial-gradient(circle at 80% 20%,rgba(59,130,246,.15),transparent 35%),radial-gradient(circle at 50% 80%,rgba(34,197,94,.15),transparent 40%)"
        }}
      />

      {/* Floating Icons */}
      <div style={{position:"absolute",top:"5%",left:"5%",fontSize:"70px"}}>☀️</div>
      <div style={{position:"absolute",top:"10%",right:"6%",fontSize:"70px"}}>⚡</div>
      <div style={{position:"absolute",bottom:"8%",left:"6%",fontSize:"65px"}}>🌊</div>
      <div style={{position:"absolute",bottom:"10%",right:"6%",fontSize:"65px"}}>💨</div>
      {/* Card */}
      <div
        style={{
          position:"relative",
          zIndex:5,
          width:"100%",
          width:"min(95vw,950px)",
          padding:"clamp(20px,4vw,55px)",
          borderRadius:"clamp(18px,3vw,35px)",
          background:"rgba(255,255,255,.08)",
          backdropFilter:"blur(18px)",
          border:"2px solid rgba(255,255,255,.15)",
          textAlign:"center",
          boxShadow:"0 0 40px rgba(59,130,246,.35)"
        }}
      >
        <div style={{fontSize:"clamp(48px,8vw,72px)",marginBottom:"15px"}}>⚡</div>
        <h1
          style={{
            margin:0,
            fontSize:"clamp(28px,5vw,56px)",
            fontWeight:"900",
            color:"#fde047"
          }}
        >
          Types of Energy Quiz

        </h1>

        <p
          style={{
            marginTop:"20px",
            color:"#cbd5e1",
            fontSize:"clamp(16px,2.8vw,26px)",
            lineHeight:"1.6"
          }}
        >
          Watch the learning video and test your knowledge.
          <br />
          Each attempt contains
          <span
            style={{color:"#4ade80",fontWeight:"800"}}>
            {" "}15 Random Questions{" "}
          </span>
          with random answer options.
        </p>
        {/* Buttons */}
        <div
          style={{
            display:"flex",
            justifyContent:"center",
            gap:"18px",
            flexWrap:"wrap",
            flexDirection:"row",
            marginTop:"45px"
          }}
        >
          <div
            onClick={beginQuiz}
            style={{
              padding:"clamp(12px,2vw,22px) clamp(20px,4vw,48px)",
              fontSize:"clamp(16px,3vw,30px)",
              borderRadius:"22px",
              background:"linear-gradient(135deg,#22c55e,#16a34a)",
              color:"#fff",
              fontWeight:"800",
              cursor:"pointer",
              boxShadow:"0 0 28px rgba(34,197,94,.65)"
            }}
          >
           ▶ Start Quiz
          </div>
          <div
            onClick={() => {
              setVideoEnded(false);
              setStartQuiz(false);
            }}
            style={{
              padding:"clamp(12px,2vw,22px) clamp(20px,4vw,48px)",
              fontSize:"clamp(16px,3vw,30px)",
              borderRadius:"22px",
              background:"linear-gradient(135deg,#2563eb,#1d4ed8)",
              color:"#fff",
              fontWeight:"800",
              cursor:"pointer",
              boxShadow:"0 0 28px rgba(37,99,235,.65)"
            }}
          >
            🎥 Watch Video Again
          </div>
        </div>
        <div
          style={{
            marginTop:"40px",
            fontSize:"22px",
            color:"#cbd5e1",
            lineHeight:"38px"
          }}
        >
          📺 TV : Arrow Keys + OK / Enter
          <br />
          📱 Mobile : Tap an option to answer
        </div>
      </div>
    </div>
  );
}

/* ==========================================================
                QUIZ COMPLETED SCREEN
========================================================== */

if (quizCompleted) {
  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:"linear-gradient(135deg,#020617,#0f172a,#1e3a8a,#065f46)",
        padding: "30px",
        fontFamily: "Poppins,sans-serif",
      }}
    >
      {/* =====================================
              Animated Background Glow
      ===================================== */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:"radial-gradient(circle at 18% 20%,rgba(250,204,21,.18),transparent 35%),radial-gradient(circle at 82% 25%,rgba(59,130,246,.18),transparent 35%),radial-gradient(circle at 50% 82%,rgba(34,197,94,.18),transparent 40%)",
        }}
      />

      {/* Floating Energy Icons */}

      <div style={{position:"absolute",top:"5%",left:"5%",fontSize:"72px"}}>⚡</div>
      <div style={{position:"absolute",top:"10%",right:"6%",fontSize:"68px"}}>☀️</div>
      <div style={{position:"absolute",bottom:"8%",left:"6%",fontSize:"68px"}}>🌊</div>
      <div style={{position:"absolute",bottom:"10%",right:"6%",fontSize:"68px"}}>💨</div>
      <div style={{position:"absolute",top:"45%",left:"3%",fontSize:"58px"}}>🔋</div>
      <div style={{position:"absolute",top:"45%",right:"3%",fontSize:"58px"}}>💡</div>
      {/* =====================================
                Result Card
      ===================================== */}

      <div
        style={{
          position:"relative",
          zIndex:10,
          width:"min(95vw,950px)",
          padding:"clamp(18px,4vw,50px)",
          background:"rgba(255,255,255,.08)",
          backdropFilter:"blur(18px)",
          borderRadius:"35px",
          border:"2px solid rgba(255,255,255,.15)",
          textAlign:"center",
          boxShadow:"0 0 40px rgba(59,130,246,.35)"
        }}
      >

        <div style={{fontSize:"72px",marginBottom:"12px"}}>
          🎉
        </div>
        <h1
          style={{
            margin:0,
            fontSize:"clamp(30px,5vw,58px)",
            fontWeight:"900",
            color:"#fde047",
            textShadow:"0 0 18px rgba(250,204,21,.6)"
          }}
        >
          Quiz Completed
        </h1>
        <p
          style={{
            marginTop:"18px",
            marginBottom:"35px",
            fontSize:"28px",
            color:"#cbd5e1"
          }}
        >
          Great job completing the
          <span
            style={{
              color:"#4ade80",
              fontWeight:"800"
            }}
          >
            {" "}Types of Energy Quiz
          </span>

        </p>
        {/* =====================================
                  SCORE CIRCLE
        ===================================== */}
        <div
          style={{
            width:"clamp(140px,32vw,230px)",
            height:"clamp(140px,32vw,230px)",
            fontSize:"clamp(34px,7vw,60px)",
            margin:"30px auto",
            borderRadius:"50%",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            background:"linear-gradient(135deg,#22c55e,#15803d)",
            border:"8px solid rgba(255,255,255,.22)",
            color:"#ffffff",
            fontWeight:"900",
            boxShadow:"0 0 45px rgba(34,197,94,.75)"
          }}
        >
          {score}/{QUESTIONS_PER_ATTEMPT}
        </div>

        {/* =====================================
                PERCENTAGE
        ===================================== */}
        <div
          style={{
            fontSize:"34px",
            fontWeight:"800",
            color:"#60a5fa",
            marginBottom:"18px"
          }}
        >
          {Math.round((score / QUESTIONS_PER_ATTEMPT) * 100)}
          % Score

        </div>

        {/* =====================================
            PERFORMANCE MESSAGE
        ===================================== */}

        <div
          style={{
            fontSize:"clamp(24px,4vw,40px)",
            fontWeight:"900",
            color:"#4ade80",
            marginBottom:"35px"
          }}
        >
          {getPerformanceText()}
        </div>
        {/* =====================================
                  ACTION BUTTONS
        ===================================== */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "25px",
            flexWrap: "wrap",
            marginBottom: "35px",
          }}
        >
          {/* PLAY AGAIN */}

          <div
            onClick={beginQuiz}
            style={{
              padding: "20px 45px",
              borderRadius: "22px",
              background:"linear-gradient(135deg,#22c55e,#16a34a)",
              color: "#fff",
              fontSize: "28px",
              fontWeight: "800",
              cursor: "pointer",
              border: "3px solid rgba(255,255,255,.15)",
              boxShadow:"0 0 30px rgba(34,197,94,.65)",
            }}
          >
            🔄 Play Again
          </div>

          {/* WATCH VIDEO AGAIN */}

          <div
            onClick={() => {
              setVideoEnded(false);
              setStartQuiz(false);
              setQuizCompleted(false);
            }}
            style={{
              padding: "20px 45px",
              borderRadius: "22px",
              background:"linear-gradient(135deg,#2563eb,#1d4ed8)",
              color: "#fff",
              fontSize: "28px",
              fontWeight: "800",
              cursor: "pointer",
              border: "3px solid rgba(255,255,255,.15)",
              boxShadow:"0 0 30px rgba(37,99,235,.65)",
            }}
          >
            🎥 Watch Video Again
          </div>

        </div>

      </div>

    </div>

  );

}

/* ==========================================================
                    QUIZ HISTORY
========================================================== */

<div
  style={{
    marginTop: "35px",
    width: "100%",
    maxWidth: "950px",
    background: "rgba(255,255,255,.08)",
    backdropFilter: "blur(18px)",
    borderRadius: "30px",
    border: "2px solid rgba(255,255,255,.12)",
    padding: "28px",
    boxShadow: "0 0 30px rgba(59,130,246,.25)",
  }}
>
  <h2
    style={{
      textAlign: "center",
      fontSize: "36px",
      color: "#fde047",
      fontWeight: "900",
      marginBottom: "25px",
    }}
  >
    📊 Quiz History
  </h2>

  {scoreHistory.length === 0 ? (
    <div
      style={{
        textAlign: "center",
        fontSize: "24px",
        color: "#cbd5e1",
        padding: "30px",
      }}
    >
      No quiz attempts yet.
    </div>
  ) : (
    <div
      style={{
        maxHeight: "320px",
        overflowY: "auto",
      }}
    >
      {scoreHistory.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 20px",
            marginBottom: "15px",
            borderRadius: "18px",
            background:"linear-gradient(135deg,rgba(37,99,235,.20),rgba(34,197,94,.15))",
            border: "1px solid rgba(255,255,255,.10)",
          }}
        >
          <div
            style={{
              width: "170px",
              color: "#ffffff",
              fontSize: "22px",
              fontWeight: "700",
            }}
          >
            Attempt #{scoreHistory.length - index}
          </div>

          <div
            style={{
              width: "130px",
              textAlign: "center",
              color: "#4ade80",
              fontSize: "28px",
              fontWeight: "900",
            }}
          >
            {item.score}/{item.total}
          </div>
          <div
            style={{
              width: "120px",
              textAlign: "center",
              color: "#60a5fa",
              fontSize: "22px",
              fontWeight: "700",
            }}
          >
            {item.percentage}%
          </div>

          <div
            style={{
              width: "250px",
              textAlign: "right",
              color: "#cbd5e1",
              fontSize: "17px",
            }}
          >
            {item.date}
          </div>

        </div>

      ))}

    </div>

  )}

</div>
/* ==========================================================
                    QUIZ SCREEN
========================================================== */

// const current = questions[currentQuestion];
return (
<div
  style={{
    minHeight:"100vh",
    position:"relative",
    overflow:"hidden",
    background:"linear-gradient(135deg,#020617,#0f172a,#1e3a8a,#065f46)",
    fontFamily:"Poppins,sans-serif",
    color:"#ffffff",
    padding:"18px"
  }}
>
  {/* Background Glow */}
  <div
    style={{
      position:"absolute",
      inset:0,
      background:"radial-gradient(circle at 15% 20%,rgba(250,204,21,.18),transparent 35%),radial-gradient(circle at 85% 20%,rgba(59,130,246,.18),transparent 35%),radial-gradient(circle at 50% 80%,rgba(34,197,94,.18),transparent 40%)"
    }}
  />
  {/* Floating Icons */}
  <div style={{position:"absolute",top:"4%",left:"4%",fontSize:"70px"}}>☀️</div>
  <div style={{position:"absolute",top:"8%",right:"5%",fontSize:"70px"}}>⚡</div>
  <div style={{position:"absolute",bottom:"8%",left:"5%",fontSize:"65px"}}>🌊</div>
  <div style={{position:"absolute",bottom:"8%",right:"5%",fontSize:"65px"}}>💨</div>
  <div style={{position:"absolute",top:"45%",left:"3%",fontSize:"55px"}}>🔋</div>
  <div style={{position:"absolute",top:"45%",right:"3%",fontSize:"55px"}}>💡</div>

  {/* ================= HEADER ================= */}
  <div
    style={{
      position:"relative",
      zIndex:5,
      textAlign:"center",
      // marginBottom:"0px"
    }}
  >
    <h1
      style={{
        margin:0,
        fontSize:"clamp(26px,5vw,46px)",
        fontWeight:"900",
        color:"#fde047"
      }}
    >
      ⚡ Types of Energy Quiz
    </h1>
    <div
      style={{
        marginTop:"12px",
        fontSize:"clamp(16px,2.5vw,22px)",
        color:"#bfdbfe",
        fontWeight:"700"
      }}
    >
      Question {currentQuestion + 1} / {QUESTIONS_PER_ATTEMPT}
    </div>
  </div>
  {/* ================= PROGRESS BAR ================= */}
  <div
    style={{
      position:"relative",
      zIndex:5,
      width:"100%",
      width:"min(96vw,1000px)",
      margin:"0 auto 20px auto"
    }}
  >
    <div
      style={{
        display:"flex",
        justifyContent:"space-between",
        marginBottom:"5px",
        color:"#ffffff",
        fontWeight:"700",
        fontSize:"22px"
      }}
    >
      <span>Progress</span>
      <span>
        {Math.round(((currentQuestion + 1) / QUESTIONS_PER_ATTEMPT) * 100)}%
      </span>
    </div>

    <div
      style={{
        width:"100%",
        height:"clamp(8px,2vw,18px)",
        borderRadius:"20px",
        overflow:"hidden",
        background:"rgba(255,255,255,.15)"
      }}
    >
      <div
        style={{
          width:`${((currentQuestion + 1) / QUESTIONS_PER_ATTEMPT) * 100}%`,
          height:"100%",
          background:"linear-gradient(90deg,#22c55e,#facc15,#3b82f6)",
          transition:"width .35s ease"
        }}
      />
    </div>
  </div>

  {/* ================= QUESTION CARD ================= */}

  <div
    style={{
      position:"relative",
      zIndex:5,
      width:"min(96vw,900px)",
      padding:"clamp(12px,2vw,20px)",
      maxHeight:"78vh",
      overflowY:"auto",
      margin:"0 auto",
      background:"rgba(255,255,255,.08)",
      backdropFilter:"blur(18px)",
      borderRadius:"25px",
      border:"2px solid rgba(255,255,255,.12)",
      
    }}
  >
    <h2
      style={{
        textAlign:"center",
        fontSize:"clamp(18px,3vw,28px)",
        lineHeight:"1.35",
        marginBottom:"15px"
      }}
    >
      {current.question}
    </h2>
    {/* ================= OPTIONS ================= */}
    <div>
      {options.map((option, index) => (
        <div
          key={index}
          onClick={() => moveToNextQuestion(option)}
          style={{
            display:"flex",
            alignItems:"center",
            gap:"10px",
            padding:"clamp(10px,2vw,14px) clamp(12px,2vw,18px)",
            marginBottom:"14px",
            borderRadius:"16px",
            cursor:"pointer",
            transition:"all .25s ease",
            background:selectedOption === index ? "linear-gradient(135deg,#facc15,#f59e0b)" : "rgba(255,255,255,.08)",
            color:selectedOption === index ? "#111827" : "#ffffff",
            border:selectedOption === index? "3px solid #ffffff": "2px solid rgba(255,255,255,.12)",
            transform:selectedOption === index ? "scale(1.03)" : "scale(1)",
            boxShadow:selectedOption === index ? "0 0 25px rgba(250,204,21,.7)" : "none",
          }}
        >
          {/* Option Letter */}
          <div
            style={{
              width:"clamp(32px,6vw,40px)",
              height:"clamp(32px,6vw,40px)",
              fontSize:"clamp(14px,2vw,18px)",
              borderRadius:"50%",
              display:"flex",
              justifyContent:"center",
              alignItems:"center",
              flexShrink:0,
              fontWeight:"900",
              background:selectedOption === index ? "#ffffff" : "rgba(255,255,255,.15)",
              color:selectedOption === index ? "#111827" : "#ffffff",
            }}
          >
            {String.fromCharCode(65 + index)}
          </div>
          {/* Option Text */}
          <div
            style={{
              flex:1,
              fontSize:"clamp(16px,2.6vw,22px)",
              fontWeight:"700",
              lineHeight:"36px",
            }}
          >
            {option}
          </div>
          {/* Selected Arrow */}
          {selectedOption === index && (
            <div
              style={{
                fontSize:"28px",
                fontWeight:"900",
              }}
            >
              ►
            </div>
          )}
        </div>
      ))}
    </div>

    {/* ==========================================================
                    PART 3C-2 CONTINUES BELOW
    ========================================================== */}
    {/* ================= FEEDBACK MESSAGE ================= */}
    <div
      style={{
        minHeight:"10px",
        marginTop:"35px",
        textAlign:"center",
        fontSize:"28px",
        fontWeight:"800",
        color:message.startsWith("✅") ? "#4ade80" : message.startsWith("❌") ? "#f87171" : "#ffffff",
        transition:"all .3s ease"
      }}
    >
      {message}
    </div>

    {/* ================= SCORE SECTION ================= */}

    <div
      style={{
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        flexWrap:"wrap",
        gap:"20px",
        marginTop:"30px",
        padding:"14px",
        borderRadius:"20px",
        background:"rgba(255,255,255,.06)",
        border:"1px solid rgba(255,255,255,.12)"
      }}
    >
      <div>
        <div style={{fontSize:"18px",color:"#cbd5e1"}}> Current Score</div>
        <div
          style={{
            fontSize:"clamp(22px,5vw,38px)",
            fontWeight:"900",
            color:"#4ade80"
          }}
        >
          {score} / {QUESTIONS_PER_ATTEMPT}
        </div>
      </div>
      <div style={{textAlign:"right"}}>
        <div style={{fontSize:"18px",color:"#cbd5e1"}}>
          Remaining Questions
        </div>
        <div
          style={{
            fontSize:"38px",
            fontWeight:"900",
            color:"#60a5fa"
          }}
        >
          {QUESTIONS_PER_ATTEMPT - currentQuestion - 1}
        </div>

      </div>

    </div>
  </div>

</div>

);

}