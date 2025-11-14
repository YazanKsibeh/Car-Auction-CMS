import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import save from "../../../Assets/save.svg";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function EditFaq({ReadFaqs, setEditFaq, setDoneEdit, selectedId }) {
  const [questionAr, setQuestionAr] = useState("");
  const [questionEn, setQuestionEn] = useState("");
  const [answerAr, setAnswerAr] = useState("");
  const [answerEn, setAnswerEn] = useState("");
  const [loading, setloading] = useState(false);

  const notify = (message) => toast.success(`${message} `,{
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });

  const errorNotify=(message)=>
   toast.error(`${message}`, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    });

    
  const CatcherrorNotify=()=>toast.error(`حدث خطأ ما !`, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    });

  useEffect(() => {
    setloading(true);
    Axios.get(`/api/faqs/${selectedId}`)
      .then((data) => {
        setQuestionAr(data.data.data.questionAr);
        setQuestionEn(data.data.data.questionEn);
        setAnswerAr(data.data.data.answerAr);
        setAnswerEn(data.data.data.answerEn);
      })
      .catch((err) => console.log(err))
      .finally(() => setloading(false));
  }, []);

  async function HandelEditFaq(e) {
    e.preventDefault();
    setloading(true);
    try {
      const formData = new FormData();
      formData.append("questionAr", questionAr);
      formData.append("questionEn", questionEn);
      formData.append("answerAr", answerAr);
      formData.append("answerEn", answerEn);
      const res = await Axios.patch(`/api/faqs/${selectedId}`, formData);
      setloading(false);
      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setEditFaq(false);
        setDoneEdit((prev) => !prev);
    }, 1500);   
     
    } catch (err) {
      console.log(err);
      setloading(false);
      CatcherrorNotify()
      setTimeout(() => {
        setEditFaq(false);
      }, 1500);
    }
  }
  const isFormValid = questionAr && questionEn && answerAr && answerEn;


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div
        className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative"
     
      >
         {/* Header */}
         <h2 className="text-xl font-semibold text-right mb-6 text-[#297EFF]">تعديل سؤال</h2>
            <hr className="mb-6" />
            <div className="">
      <div className="flex flex-col gap-3  sm:grid sm:grid-cols-2 sm:gap-6">
      <div>
      <label className="block text-[#312F2F] font-semibold mb-2">
                  السؤال -عربي
                </label>
                <input
                  value={questionAr}
                  onChange={(e) => setQuestionAr(e.target.value)}
                  type="text"
                  className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                  required
                />
        </div>

        <div>
        <label className="block text-[#312F2F] font-semibold mb-2">
                  السؤال- انكليزي
                </label>
                <input
                  value={questionEn}
                  onChange={(e) => setQuestionEn(e.target.value)}
                  type="text"
                  required
                  className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                />
        </div>


        <div>
        <label className="block text-[#312F2F] font-semibold mb-2">
                  الجواب -عربي
                </label>
                <textarea
                  className={`w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500`}
                  value={answerAr}
                  onChange={(e) => setAnswerAr(e.target.value)}
                />
          </div>

          <div>
          <label className="block text-[#312F2F] font-semibold mb-2">
                  الجواب- انكليزي
                </label>
                <textarea
                  className={`w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500`}
                  value={answerEn}
                  onChange={(e) => setAnswerEn(e.target.value)}
                />
        </div>
      </div>
      </div>

      {/* Footer */}
      <div className="flex gap-1 flex-row-reverse mt-6">
        <button
          className="px-9 py-2 border border-black text-black rounded-lg bg-white"
          onClick={() => setEditFaq(false)}
        >
          إلغاء
        </button>
        <div
      
          className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white cursor-pointer rounded-lg ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={!isFormValid ? null : HandelEditFaq }
        >
          <button type="button" disabled={!isFormValid}>
            حفظ
          </button>
        </div>
      </div>
      </div>
      <ToastContainer />

      {loading && <Loading />}
    </div>
  );
}

export default EditFaq;
