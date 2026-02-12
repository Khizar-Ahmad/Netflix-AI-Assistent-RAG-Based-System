import { BsTrash3Fill } from "react-icons/bs";
import { HiOutlinePencil } from "react-icons/hi2";

const EachIncomeItem = ({ incomeDetails, setDeleteItem,setEditItem }: any) => {
  const fullDate = new Date(incomeDetails?.income_date);
  let year = fullDate.getFullYear();
  let month = String(fullDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  let day = String(fullDate.getDate()).padStart(2, "0");

  const formattedDate1 = `${year}-${month}-${day}`;
  return (
    <div className="font-serif tracking-wider border border-gray-300 rounded-lg p-3 mt-2">
      <div className="flex justify-between items-center">
        <h2 className="text-blue-500">{incomeDetails?.income_category}</h2>
        <div className="flex gap-3">
          <HiOutlinePencil className="cursor-pointer" onClick={()=>{
            setEditItem(incomeDetails?.id);
          }}/>
          <BsTrash3Fill
            className="text-red-400 cursor-pointer"
            onClick={() => {
              setDeleteItem(incomeDetails?.id);
            }}
          />
        </div>
      </div>
      <div className="flex justify-between my-1">
        <small className="text-gray-500">{incomeDetails?.amount} pkr</small>
        <small>{formattedDate1}</small>
      </div>
      <p className="text-xs font-extralight mt-2">
        {incomeDetails?.description}
      </p>
    </div>
  );
};

export default EachIncomeItem;
