import ReactPaginate from "react-paginate";
import './pagination.css';


function Paginate({itemsPerPage,setpage,total }) {

  const pageCount = total && itemsPerPage ? Math.ceil(total / itemsPerPage) : 0;


  return (
    <div>
      <ReactPaginate
        breakLabel="..."
        nextLabel=">"
        pageRangeDisplayed={2}
        pageCount={pageCount}
        onPageChange={(e)=>setpage(e.selected )}
        previousLabel="<"
        renderOnZeroPageCount={null}
        containerClassName="custom-pagination bg-[#EDEDED] flex items-center justify-center"
        pageLinkClassName="pagination-tag-anchor m-2 rounded-full"
        activeLinkClassName="bg-gray-300 text-white"
      />
    </div>
  );
}

export default Paginate;
