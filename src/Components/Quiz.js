import React from 'react'

const Quiz = ({data,questionNumber,setQuestionNumber,setTimeOut}) => {
    const [question,setQuestion]=useState(null); //state as user proceeds with correct question
    const [selectedAnswer,setSelectedAnswer]=useState(null); //one more state for selecting answers
    const[className , setClassName] = useState("answer"); //we will define a class name dynamically and we will require a state for that
  
  //useEffect(() =>)
  
    return (
    <div>
      Quiz
    </div>
  )
}

export default Quiz
