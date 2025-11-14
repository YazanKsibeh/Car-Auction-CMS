import { FaPencil, FaPlus } from "react-icons/fa6";
import { LuTrash2 } from "react-icons/lu";
import { useContext, useEffect, useRef, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { IoMdClose } from "react-icons/io";
import Loading from "../../loading/Loading";
import { Axios } from "../../../Api/Axios";
import edit from "../../../Assets/edit.svg";
import save from "../../../Assets/save.svg";
import { useNavigate } from "react-router-dom";
import EditFaq from "./EditFaq";
import AddFaqs from "./AddFaq";
import Cookie from "cookie-universal";
import { Perm } from "../../../utils/PermissionsContext";
import "react-toastify/dist/ReactToastify.css";
import { useTab } from "../../../utils/ActivetabsContext";
import SettingsDelete from "./SettingsDelete";
import { useSearch } from "../../../utils/SearchContext";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("faq-management");
  const [DetailUsername, setDetailUsername] = useState(null);
  const [showFullText, setShowFullText] = useState(false);
  const [fullText, setFullText] = useState("");
  const detailRef = useRef(null);
  const [isEditFaq, setEditFaq] = useState(false);
  const [AddFaq, setAddFaq] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [doneDelete, setDoneDelete] = useState(false);
  const [doneAdd, setDoneAdd] = useState(false);
  const [doneEdit, setDoneEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [faqs, setFaqs] = useState([]);
  const [selectedId, setSelectedId] = useState();
  const [complaints, setComplaints] = useState([]);
  const [aboutAr, setAboutAr] = useState("");
  const [aboutEn, setAboutEn] = useState("");
  const [isEditable, setIsEditable] = useState(false);
  const [canselEdit, setCanselEdit] = useState(false);
  const [ReadFaqs, setReadFaqs] = useState(false);
  const [total, setTotal] = useState(0);
  const [totalfaq, setTotalFaq] = useState(0);
  const [limit, setlimit] = useState(6);
  const [page, setpage] = useState(0);
  const [faqsPage, setFaqsPage] = useState(0);
  const [permissions, setPermissions] = useState([]);

  const { setActiveTabcont } = useTab();
  useEffect(()=>{
    setActiveTabcont(activeTab)
    
    },[activeTab])

  const nav = useNavigate();
  const { searchValue } = useSearch(); 


  const cookie = Cookie();
  const isSuperAdmin = cookie.get("isSuperAdmin");

  
  useEffect(()=>{
    if(!isSuperAdmin){
    permissions.includes('FAQ_READ') ? setActiveTab('faq-management'):
    permissions.includes('FEEDBACK_READ') ? setActiveTab('complaints-management'):permissions.includes('SETTING_READ') ? setActiveTab('about') : setActiveTab('')
    }
  },[permissions])


  // Mock data for FAQs
  const mockFaqs = [
    { id: 1, questionAr: "كيف يمكنني إنشاء حساب؟", questionEn: "How can I create an account?", answerAr: "يمكنك إنشاء حساب جديد من خلال الضغط على زر التسجيل في الصفحة الرئيسية", answerEn: "You can create a new account by clicking the register button on the homepage" },
    { id: 2, questionAr: "كيف يمكنني استرداد كلمة المرور؟", questionEn: "How can I recover my password?", answerAr: "اضغط على نسيت كلمة المرور في صفحة تسجيل الدخول وأدخل بريدك الإلكتروني", answerEn: "Click on forgot password on the login page and enter your email" },
    { id: 3, questionAr: "ما هي طرق الدفع المتاحة؟", questionEn: "What payment methods are available?", answerAr: "نقبل الدفع عبر البطاقات الائتمانية والحوالات البنكية", answerEn: "We accept payment via credit cards and bank transfers" },
    { id: 4, questionAr: "كيف يمكنني التواصل مع الدعم؟", questionEn: "How can I contact support?", answerAr: "يمكنك التواصل مع فريق الدعم من خلال البريد الإلكتروني support@example.com", answerEn: "You can contact the support team via email at support@example.com" }
  ];

  // Mock data for complaints
  const mockComplaints = [
    { id: 1, title: "مشكلة في تسجيل الدخول", body: "لا أستطيع تسجيل الدخول إلى حسابي رغم إدخال البيانات الصحيحة" },
    { id: 2, title: "خطأ في عرض البيانات", body: "بعض البيانات لا تظهر بشكل صحيح في الصفحة" },
    { id: 3, title: "بطء في تحميل الصفحة", body: "الصفحة تستغرق وقتاً طويلاً للتحميل" },
    { id: 4, title: "مشكلة في الدفع", body: "واجهت مشكلة أثناء عملية الدفع" }
  ];

  useEffect(() => {
    if (
      isSuperAdmin ||
      permissions.includes("FAQ_READ") ||
      (permissions.includes("FAQ_READ")&&permissions.includes("FAQ_WRITE"))
    ) {
      setLoading(true);

      // Simulate API call delay
      setTimeout(() => {
        try {
          // Use mock data for FAQs
          const startIndex = faqsPage * limit;
          const paginatedData = mockFaqs.slice(startIndex, startIndex + limit);
          
          setFaqs(paginatedData);
          setTotalFaq(mockFaqs.length);
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      }, 500);
    }
  }, [doneAdd, doneEdit, doneDelete, faqsPage,activeTab]);

  useEffect(() => {
    if (
      isSuperAdmin ||
      permissions.includes("FEEDBACK_READ") ||
      (permissions.includes("FEEDBACK_READ")&&permissions.includes("FEEDBACK_WRITE"))
    ) {
      setLoading(true);

      // Simulate API call delay
      setTimeout(() => {
        try {
          // Use mock data for complaints
          const startIndex = page * limit;
          const paginatedData = mockComplaints.slice(startIndex, startIndex + limit);
          
          setComplaints(paginatedData);
          setTotal(mockComplaints.length);
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      }, 500);
    }
  }, [page,searchValue,activeTab]);

  useEffect(() => {
    if (
      isSuperAdmin ||
      permissions.includes("SETTING_READ") ||
     ( permissions.includes("SETTING_READ")&&permissions.includes('SETTING_WRITE'))
    ){
      setLoading(true);

      // Simulate API call delay
      setTimeout(() => {
        try {
          // Use mock data for about
          setAboutAr("مرحباً بكم في نظام إدارة المزادات автомобиля. نحن منصة رائدة لتنظيم وتقديم مزادات السيارات في دولة الإمارات العربية المتحدة. هدفنا هو توفير تجربة سلسة وآمنة لجميع المستخدمين.");
          setAboutEn("Welcome to the Car Auction Management System. We are a leading platform for organizing and conducting car auctions in the United Arab Emirates. Our goal is to provide a seamless and secure experience for all users.");
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      }, 500);
    }
  }, [canselEdit,activeTab]);

  const toggleDelete = () => {
    setIsDelete(!isDelete);
  };

  function deleteHandler(id) {
    setSelectedId(id);
    setIsDelete(true);
  }

  const HandelEditAbout = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      setIsEditable(false);
      setLoading(false);
    }, 500);
  };

  // Close DetailWinner when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (detailRef.current && !detailRef.current.contains(event.target)) {
        setDetailUsername(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full">
      {/* Tab Buttons */}
      <div className="flex justify-around border-b">
        {(isSuperAdmin ||
          permissions.includes("FAQ_READ") ||
          (permissions.includes("FAQ_READ") && permissions.includes("FAQ_WRITE"))) && (
          <button
            onClick={() => setActiveTab("faq-management")}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "faq-management"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            إدارة الأسئلة الشائعة
          </button>
        )}
        {(isSuperAdmin ||
          permissions.includes("FEEDBACK_READ") ||
          (permissions.includes("FEEDBACK_READ") && permissions.includes("FEEDBACK_WRITE"))) && (
          <button
            onClick={() => setActiveTab("complaints-management")}
            className={`px-2 py-2 border-b-2 w-full ${
              activeTab === "complaints-management"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            إدارة الشكاوى
          </button>
        )}
        {(isSuperAdmin ||
          permissions.includes("SETTING_READ") ||
          (permissions.includes("SETTING_READ") && permissions.includes("SETTING_WRITE"))) && (
          <button
            onClick={() => setActiveTab("about")}
            className={`px-2 py-2 border-b-2 w-full ${
              activeTab === "about"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            معلومات عنا
          </button>
        )}
      </div>

      {/* FAQ Management Tab */}
      {activeTab === "faq-management" && (
        <div className="mt-4">
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">السؤال</th>
                  <th className="py-4 px-6 text-center text-black">الإجابة</th>
                  <th className="py-4 px-6 text-center"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {faqs.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b ${
                      index === faqs.length - 1
                        ? "border-transparent"
                        : "border-b-white"
                    }`}
                  >
                    <td className="py-[2rem] px-6 text-center">
                      <button
                        onClick={() => {
                          setFullText(item.questionAr);
                          setShowFullText(true);
                        }}
                        className="text-blue-500 underline"
                      >
                        {item.questionAr.length > 30
                          ? `${item.questionAr.substring(0, 30)}...`
                          : item.questionAr}
                      </button>
                    </td>
                    <td className="py-[2rem] px-6 text-center">
                      <button
                        onClick={() => {
                          setFullText(item.answerAr);
                          setShowFullText(true);
                        }}
                        className="text-blue-500 underline"
                      >
                        {item.answerAr.length > 30
                          ? `${item.answerAr.substring(0, 30)}...`
                          : item.answerAr}
                      </button>
                    </td>
                    <td>
                      <div className="flex items-center justify-center gap-4 mx-2">
                        {(isSuperAdmin ||
                          (permissions.includes("FAQ_READ") &&
                            permissions.includes("FAQ_WRITE"))) && (
                          <>
                            <button
                              onClick={() => deleteHandler(item.id)}
                              className="bg-[#E50019] shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600"
                            >
                              <LuTrash2 />
                            </button>
                            <button
                              onClick={() => {
                                setEditFaq(true);
                                setSelectedId(item.id);
                              }}
                              className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                            >
                              <FaPencil />
                            </button>
                          </>
                        )}
                        {permissions.includes("FAQ_READ") &&
                          !(permissions.includes("FAQ_READ") && permissions.includes("FAQ_WRITE")) && (
                            <>
                              <button className="bg-[#555454] cursor-not-allowed shadow-[#555454] text-white p-3 rounded-full shadow-md">
                                <LuTrash2 />
                              </button>
                              <button
                                onClick={() => {
                                  setEditFaq(true);
                                  setSelectedId(item.id);
                                  setReadFaqs(true);
                                }}
                                className="bg-[#5CE19F] cursor-pointer shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                              >
                                <FaPencil />
                              </button>
                            </>
                          )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(isSuperAdmin ||
            (permissions.includes("FAQ_READ") && permissions.includes("FAQ_WRITE"))) && (
            <div className="relative">
              <div
                className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
                style={{
                  boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
                }}
              ></div>
              <button
                onClick={() => setAddFaq(true)}
                className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full hover:bg-[#297EFF] transition duration-300"
                style={{
                  boxShadow:
                    "0px 4px 10px rgba(0, 0, 0, 0.8), 0px 0px 15px 5px rgba(255, 255, 255, 0.9)",
                }}
              >
                <FaPlus className="text-xl" />
              </button>
            </div>
          )}

          {AddFaq && <AddFaqs setAddFaq={setAddFaq} setDoneAdd={setDoneAdd} />}
          {isEditFaq && (
            <EditFaq
              setDoneEdit={setDoneEdit}
              setEditFaq={setEditFaq}
              selectedId={selectedId}
              ReadFaqs={ReadFaqs}
            />
          )}
          {isDelete && (
            <SettingsDelete
              setIsDelete={setIsDelete}
              selectedId={selectedId}
              setDoneDelete={setDoneDelete}
            />
          )}
        </div>
      )}

      {/* Complaints Management Tab */}
      {activeTab === "complaints-management" && (
        <div className="mt-4">
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">العنوان</th>
                  <th className="py-4 px-6 text-center text-black">الوصف</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {complaints.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b ${
                      index === complaints.length - 1
                        ? "border-transparent"
                        : "border-b-white"
                    }`}
                  >
                    <td className="py-[2rem] px-6 text-center">{item.title}</td>
                    <td className="py-[2rem] px-6 text-center">
                      <button
                        onClick={() => {
                          setDetailUsername(item);
                        }}
                        className="text-blue-500 underline"
                      >
                        {item.body.length > 30
                          ? `${item.body.substring(0, 30)}...`
                          : item.body}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* About Tab */}
      {activeTab === "about" && (
        <div className="mt-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">معلومات عنا</h2>
              {(isSuperAdmin ||
                (permissions.includes("SETTING_READ") &&
                  permissions.includes("SETTING_WRITE"))) && (
                <button
                  onClick={() => setIsEditable(true)}
                  className="flex items-center gap-2 bg-[#297EFF] text-white px-4 py-2 rounded-md hover:bg-[#1a6ae0]"
                >
                  <img src={edit} alt="edit" className="w-4 h-4" />
                  تعديل
                </button>
              )}
            </div>

            {isEditable ? (
              <form onSubmit={HandelEditAbout}>
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">الوصف بالعربية</label>
                  <textarea
                    value={aboutAr}
                    onChange={(e) => setAboutAr(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#297EFF]"
                    rows="6"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">Description in English</label>
                  <textarea
                    value={aboutEn}
                    onChange={(e) => setAboutEn(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#297EFF]"
                    rows="6"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex items-center gap-2 bg-[#297EFF] text-white px-4 py-2 rounded-md hover:bg-[#1a6ae0]"
                  >
                    <img src={save} alt="save" className="w-4 h-4" />
                    حفظ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditable(false);
                      setCanselEdit((prev) => !prev);
                    }}
                    className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
                  >
                    <IoMdClose className="text-lg" />
                    إلغاء
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">العربية</h3>
                  <p className="text-gray-600 whitespace-pre-line">{aboutAr}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">English</h3>
                  <p className="text-gray-600 whitespace-pre-line">{aboutEn}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full Text Modal */}
      {showFullText && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">النص الكامل</h3>
              <button
                onClick={() => setShowFullText(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <IoMdClose className="text-2xl" />
              </button>
            </div>
            <p className="text-gray-600 whitespace-pre-line">{fullText}</p>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {DetailUsername && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div ref={detailRef} className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">تفاصيل الشكوى</h3>
              <button
                onClick={() => setDetailUsername(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <IoMdClose className="text-2xl" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800">العنوان:</h4>
                <p className="text-gray-600">{DetailUsername.title}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">الوصف:</h4>
                <p className="text-gray-600">{DetailUsername.body}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading && <Loading />}
      
      <div className="fixed bottom-0 w-full pl-8 lg:pl-[18rem]">
        {activeTab === "faq-management" ? (
          <Paginate itemsPerPage={limit} setpage={setFaqsPage} total={totalfaq} />
        ) : activeTab === "complaints-management" ? (
          <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
        ) : null}
      </div>
      
      {/* Demo Mode Notice */}
      <div className="text-center text-sm text-gray-500 mt-4">
        <p>الوضع التجريبي مفعل - البيانات المعروضة هي بيانات تجريبية</p>
      </div>
    </div>
  );
};

export default Settings;