import { IoMdClose } from "react-icons/io";
import trashSvg from "../../../Assets/trash.svg";
import { Axios } from "../../../Api/Axios";
import { toast, ToastContainer } from "react-toastify";

function DeleteTable({tableSelectedId, setDoneTableDelete ,setIsTableDelete,setLoading}) {

  const notify = (message) =>
    toast.success(`${message} `, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

    const errorNotify = (message) =>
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
  
    const CatcherrorNotify = () =>
      toast.error(`حدث خطأ ما !`, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
  

      const confirmDelete = async (selectedId) => {
        setLoading(true);
        try {
          const res = await Axios.delete(`/api/tables/${selectedId}`);
          setLoading(false);     
          if (res.status === 200) {
            if (res.data.status === 200) {
              notify(res.data.message);
            } else {
              errorNotify(res.data.message);
            }
          }

          setTimeout(() => {
            setDoneTableDelete((prev) => !prev);
            setIsTableDelete(false);
          }, 1500);   
        } catch (err) {
          setLoading(false);
          console.log(err);
          setIsTableDelete(false);
          CatcherrorNotify();
        }
      };
  return (
    <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div
        className="p-6 rounded-lg shadow-lg w-full max-w-lg md:w-2/3 lg:w-1/3 relative"
        style={{
          background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
        }}
      >
        <form>
          <div className="m-4">
            <h3 className="text-[#312F2F] py-4 font-bold">
              هل انت متأكد من الحذف؟
            </h3>
          </div>
          <div className="flex gap-1 flex-row-reverse mt-6">
        <button
          className="px-9 py-2 border border-black text-black rounded-lg bg-white"
          onClick={() => setIsTableDelete(false)}
        >
          إلغاء
        </button>
        <div
          onClick={() => {
            confirmDelete(tableSelectedId);
          }}
          className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg `}
        >
          <button type="button" >
            حذف
          </button>
        </div>
      </div>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}

export default DeleteTable;
