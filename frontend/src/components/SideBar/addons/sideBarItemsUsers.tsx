import { VscDashboard } from "react-icons/vsc";

interface itemsType {
  label: string;
  icon: JSX.Element;
  link: string;
}
const items: itemsType[] = [
  {
    label: "Dashboard",
    icon: <VscDashboard className="w-5 h-5" />,
    link: "/dashboard",
  },
  {
    label: "Incomes",
    icon: <VscDashboard className="w-5 h-5" />,
    link: "/income",
  },
  {
    label: "Expenses",
    icon: <VscDashboard className="w-5 h-5" />,
    link: "/expense",
  },
];

export default items;
