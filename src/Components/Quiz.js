import React,{useState, useEffect} from 'react';

const Quiz = ({data,questionNumber,setQuestionNumber,setTimeOut}) => {
    const [question,setQuestion]=useState(null); //state as user proceeds with correct question
    const [selectedAnswer,setSelectedAnswer]=useState(null); //one more state for selecting answers
    const [className , setClassName] = useState("answer");//we will define a class name dynamically and we will require a state for that
  
  useEffect(() =>{
    setQuestion(data[questionNumber-1]); // data is array of questions
  },[data,questionNumber])//useEffect will run when we have chnge in data & ques no. 
  

  const delay = (duration, callBack) => {
    setTimeout(() => {
      callBack();
    }, duration);
  };

  const handleClick = (item) => {
    setSelectedAnswer(item);
    setClassName("answer active");

    // setTimeOut(() => {
    //   setClassName(item.correct ? "answer correct" : "answer wrong");
    // }, 3000);

    delay(3000, () => {
      setClassName(item.correct ? "answer correct" : "answer wrong");
    });

    delay(5000, () => {
      if (item.correct) {
        correctAnswer();
        delay(1000, () => {
          setQuestionNumber((prev) => prev + 1);
          setSelectedAnswer(null);
        });
      } else {
        wrongAnswer();
        delay(1000, () => {
          setTimeOut(true);
        });
      }
    });
  };
    return (
   <div className="quiz">
    <div className="question">{question?.question}</div>
   {/*each question will be stored in question state*/}
   <div className="answers">
    {question?.answers.map((item) => (
      <div className={selectedAnswer === item ? className : "answer"}
      onClick={() => !selectedAnswer && handleClick(item)} /*so that user cannot select another answer  if he had already */
      > {/*item is actual answer*/}
         
        {item.text}
    </div>
    ))}
   </div>
   </div>
  );
};

export default Quiz;
