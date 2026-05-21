import './HabitQuestion.css';
function HabitQuestion({setTodayStatus,displayQues}:any){
return (
    <div className='habit-ques-outer-con'>
        <div className="question-display">{displayQues}</div>
        <div className="answer-box">
            <div className="answer" onClick={()=>setTodayStatus("yes")}>
                <img src="/happy.png" alt="yes emoji" />
                <div className='answerText'>yes</div>
            </div>
            <div className="answer" onClick={()=>setTodayStatus("no")}>
                <img src="/sad.png" alt="no emoji" />
                                <div className='answerText'>No</div>

            </div>
        </div>
    </div>
);
}
export default HabitQuestion;