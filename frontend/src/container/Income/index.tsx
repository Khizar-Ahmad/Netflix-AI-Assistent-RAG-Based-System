import { FormProvider, useForm } from "react-hook-form";
import AppSelect from "../../components/Select";
import InputField from "../../components/InputField";
import DatePicker from "../../components/DatePickerComponent";
import TextArea from "../../components/TextArea";
import { Loader2 } from "lucide-react";
import { cn } from "../../utils/utils";
import InfiniteScroll from "react-infinite-scroll-component";
import {
  useDeleteData,
  useGetData,
  usePostData,
  useUpdateData,
} from "../../hooks/useAPIHooks";
import incomeSchema from "../../config/addIncomeSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector } from "react-redux";
import NotificationService from "../../utils/NotificationService";
import DateRangePicker from "../../components/DatePicker_RangeVersion";
import { useEffect, useState } from "react";
import EachIncomeItem from "./addons/EachIncomeItem";
import ConfirmationModal from "../../components/Deletion_Modal/Confirmation_Modal";

interface dataType {
  income_source: { label: string; value: string };
  amount: string;
  incomeDate: { startDate: string; endDate: string };
  description: string;
}

const Income = () => {
  const methods = useForm({
    resolver: yupResolver(incomeSchema),
  });

  const [deleteItem, setDeleteItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [limit, setLimit] = useState(6);
  const methods2 = useForm();

  const [incomes, setIncomes] = useState({
    totalIncome: 0,
    incomesArr: [],
    hasMore: false,
  });

  const { notifySuccess } = NotificationService();

  const user = useSelector((state: any) => state?.user);

  const { mutateAsync: getListIncomes, isPending } = usePostData();

  const { mutateAsync: deleteIncome } = useDeleteData(() => {
    setDeleteItem(null);
    notifySuccess("Income Record Deleted Successfully!");
    dateBasedFiltering();
  });

  const { mutateAsync: editIncome } = useUpdateData(() => {
    notifySuccess("Item Updated Successfully!");
    methods.reset({
      amount: "",
      income_source: { label: null, value: null },
      incomeDate: { startDate: null, endDate: null },
      description: "",
    });
    dateBasedFiltering();
    setEditItem(null);
  });

  const { mutateAsync: addIncome, isPending: isPostingData } = usePostData(
    () => {
      notifySuccess("Income Added Successfully!");
      methods.reset({
        amount: "",
        income_source: { label: null, value: null },
        incomeDate: { startDate: null, endDate: null },
        description: "",
      });

      dateBasedFiltering();
    }
  );

  console.log("This is User", user);
  const { data: categories } = useGetData({
    endPoint: "admin/getIncomeCategories",
    key: ["getIncomeCategories"],
  });

  console.log("This is Categories", categories);

  const dateRange = methods2.watch("range");

  console.log("range:", dateRange);

  const dateBasedFiltering = async () => {
    if (!dateRange || dateRange?.startDate === null) {
      const data = await getListIncomes({
        endPoint: `income/getFilteredIncomes/${user?.user?.id}`,
        data: {
          date: dateRange || { ...dateRange },
        },
        params: [
          {
            name: "limit",
            value: limit,
          },
        ],
        isJSONPayload: true,
      });
      console.log("AllIncomeList: ", data);
      setIncomes({
        totalIncome: data?.totalIncome,
        incomesArr: [...data?.incomes],
        hasMore: data.hasMore,
      });
    } else {
      let fullDate = new Date(dateRange?.startDate);

      let year = fullDate.getFullYear();
      let month = String(fullDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
      let day = String(fullDate.getDate()).padStart(2, "0");

      const formattedDate1 = `${year}-${month}-${day}`;
      fullDate = new Date(dateRange?.endDate);
      year = fullDate.getFullYear();
      month = String(fullDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
      day = String(fullDate.getDate()).padStart(2, "0");

      const formattedDate2 = `${year}-${month}-${day}`;
      const data = await getListIncomes({
        endPoint: `income/getFilteredIncomes/${user?.user?.id}`,
        data: {
          date: { startDate: formattedDate1, endDate: formattedDate2 },
        },
        params: [
          {
            name: "limit",
            value: limit,
          },
        ],
        isJSONPayload: true,
      });
      setIncomes({
        totalIncome: data?.totalIncome,
        incomesArr: [...data?.incomes],
        hasMore: data.hasMore,
      });
      console.log("filtered incomeList", data);
    }
  };

  const fetchMoreData = () => {
    setLimit(limit + 6);
    console.log("fetchMoreData executed");
  };

  useEffect(() => {
    setLimit(6);
    dateBasedFiltering();
  }, [dateRange]);

  useEffect(() => {
    dateBasedFiltering();
  }, [limit]);

  // useEffect(()=>{
  //   if(editItem){
  //     methods.setValue
  //   }
  // },[editItem])

  const options =
    categories?.data.map((item) => {
      return { label: item.name, value: `${item.id}` };
    }) ?? [];

  const successHandler = (itemDetails: any) => {
    console.log("This is the item: ", itemDetails);
    const fullDate = new Date(itemDetails?.income_date);
    const itemCategory = options.find(
      (item) => item.label === itemDetails.income_category
    );
    // const formattedDate = fullDate.toISOString().split("T")[0];
    const year = fullDate.getFullYear();
    const month = String(fullDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(fullDate.getDate()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}`;

    methods.setValue("amount", itemDetails?.amount);
    methods.setValue("income_source", itemCategory);
    methods.setValue("description", itemDetails?.description);
    methods.setValue("incomeDate", {
      startDate: formattedDate,
      endDate: formattedDate,
    });
  };

  useGetData({
    endPoint: `income/getIncomeItem/${editItem}`,
    key: ["getItem", editItem],
    successHandler,
    enabled: !!editItem,
  });

  const addIncomeSource = async (formData: dataType) => {
    const fullDate = new Date(formData?.incomeDate?.startDate);

    // const formattedDate = fullDate.toISOString().split("T")[0];
    const year = fullDate.getFullYear();
    const month = String(fullDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(fullDate.getDate()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}`;

    console.log("Formatted Date", formattedDate);

    const payload = {
      description: formData?.description,
      amount: formData?.amount,
      income_date: formattedDate,
      income_category: formData?.income_source?.label,
      userId: user?.user?.id,
    };

    if (!!editItem) {
      await editIncome({
        endPoint: `income/editIncome/${editItem}`,
        data: { ...payload },
        isJSONPayload: true,
        method: "patch",
      });
      return;
    }

    await addIncome({
      endPoint: "income/addIncome",
      data: { ...payload },
      isJSONPayload: true,
    });

    console.log("Payload:", payload);
  };

  const deleteRecord = async () => {
    await deleteIncome({
      endPoint: `income/deleteIncome/${deleteItem}`,
    });
  };

  return (
    <>
      {!!deleteItem && (
        <ConfirmationModal
          deleteRecord={deleteRecord}
          cancelDelete={setDeleteItem}
        />
      )}
      <div className="border border-gray-300 w-full h-[90vh] p-5 rounded-md">
        <div className="w-full grid grid-cols-2">
          <div>
            <div className="text-2xl font-semibold text-blue-600 font-serif">
              Income Details
            </div>
            <div className="mt-5">
              <FormProvider {...methods}>
                <form
                  action=""
                  onSubmit={methods.handleSubmit(addIncomeSource)}
                >
                  <div className="max-w-80">
                    <AppSelect
                      name="income_source"
                      label="Income Source"
                      placeholder={"Select Income Source"}
                      options={options}
                    />
                    {methods?.formState?.errors?.income_source && (
                      <p className="text-xs font-serif tracking-wide text-red-600 mt-1">
                        {
                          methods?.formState?.errors?.income_source?.value
                            ?.message
                        }
                      </p>
                    )}
                  </div>
                  <div className="max-w-80 mt-5">
                    <InputField
                      name="amount"
                      label="Amount"
                      placeholder="Enter amount..."
                    />
                    {methods?.formState?.errors?.amount && (
                      <p className="text-xs font-serif tracking-wide text-red-600 mt-1">
                        {methods?.formState?.errors?.amount?.message}
                      </p>
                    )}
                  </div>
                  <div className="max-w-80 mt-5">
                    <DatePicker
                      name="incomeDate"
                      label="Calender"
                      disableFutureDates={true}
                      direction="up"
                    />
                    {methods?.formState?.errors?.incomeDate && (
                      <p className="text-xs font-serif tracking-wide text-red-600 mt-1">
                        {
                          methods?.formState?.errors?.incomeDate?.startDate
                            ?.message
                        }
                      </p>
                    )}
                  </div>
                  <div className="max-w-80 mt-5">
                    <TextArea name="description" label="Description" />
                    {methods?.formState?.errors?.description && (
                      <p className="text-xs font-serif tracking-wide text-red-600 mt-1">
                        {methods?.formState?.errors?.description?.message}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-5 ml-2">
                    <button
                      type="submit"
                      className={cn(
                        "px-3 py-2 max-w-80 ml-2 mt-5 bg-blue-500 text-white ring-offset-1 ring-offset-white text-sm font-serif",
                        "font-semibold tracking-wider ring-2 ring-blue-400 hover:bg-green-500 hover:ring-red-400",
                        "duration-700 rounded-lg hover:scale-105 flex items-center justify-center"
                      )}
                      disabled={isPostingData} // Disable button when loading
                    >
                      {isPostingData ? (
                        <Loader2 className="animate-spin text-gray-400 h-5 w-5" />
                      ) : editItem ? (
                        "Update Income"
                      ) : (
                        "Add Income"
                      )}
                    </button>
                    {editItem && (
                      <button
                        type="reset"
                        className={cn(
                          "px-3 py-2 max-w-80 ml-2 mt-5 bg-blue-500 text-white ring-offset-1 ring-offset-white text-sm font-serif",
                          "font-semibold tracking-wider ring-2 ring-blue-400 hover:bg-green-500 hover:ring-red-400",
                          "duration-700 rounded-lg hover:scale-105 flex items-center justify-center"
                        )}
                        disabled={isPostingData} // Disable button when loading
                        onClick={() => {
                          methods.reset({
                            amount: "",
                            income_source: { label: null, value: null },
                            incomeDate: { startDate: null, endDate: null },
                            description: "",
                          });
                          setEditItem(null);
                        }}
                      >
                        {isPostingData ? (
                          <Loader2 className="animate-spin text-gray-400 h-5 w-5" />
                        ) : (
                          "Reset Fields"
                        )}
                      </button>
                    )}
                  </div>
                </form>
              </FormProvider>
            </div>
          </div>
          <div>
            <div>
              <h2 className="text-2xl font-semibold text-blue-600 font-serif mb-1">
                List Incomes
              </h2>
              <small>In Range (2024-07-21 -- 2024-08-21 )</small>
            </div>
            <div>
              <FormProvider {...methods2}>
                <form action="">
                  <div className="max-w-72 mt-2">
                    <DateRangePicker name="range" disableFutureDates={true} />
                  </div>
                </form>
              </FormProvider>
            </div>
            <div className="flex gap-3">
              <InfiniteScroll
                dataLength={incomes?.incomesArr.length}
                next={fetchMoreData}
                hasMore={incomes?.hasMore}
                loader={<h4>Loading...</h4>}
                className="w-[350px] max-h-[400px] p-2 mt-2 border border-gray-300 rounded-lg"
              >
                {incomes?.incomesArr.length > 0 ? (
                  incomes?.incomesArr.map((item) => (
                    <EachIncomeItem
                      incomeDetails={{ ...item }}
                      setDeleteItem={setDeleteItem}
                      setEditItem={setEditItem}
                    />
                  ))
                ) :(
                  <p className="text-center font-serif font-semibold mt-3 py-8 bg-gray-400 rounded-lg">
                    No Date to Show
                  </p>
                )}
              </InfiniteScroll>

              <div className="w-72 p-2 relative text-center">
                <div className="w-full p-5 border-2 border-gray-300 rounded-xl absolute top-40">
                  <h2 className="text-2xl font-semibold font-serif">
                    Total Income
                  </h2>
                  <h4 className="text-xl font-semibold font-serif">
                    {incomes?.totalIncome} pkr
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Income;
