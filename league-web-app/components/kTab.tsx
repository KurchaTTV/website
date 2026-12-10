"use client";
import Image from "next/image";

type KTabContainerProps = {
  tabs: KTab[];
  customClassName?: string;
};

export type KTab = {
  title?: string;
  iconPath?: string;
  iconHeight?: number;
  iconWidth?: number;
  iconClassName?: string;
  tabClassName?: string;
};
type KTabProp = {
  tabProps: KTab;
};

// iconPath = "",
// title = "d",
// iconHeight = 16,
// iconWidth = 16,
// tabClassName = "me-2",
// iconClassName = "mx-1",

function Tab({ tabProps }: KTabProp) {
  const {
    iconPath = "",
    title = "",
    iconHeight = 16,
    iconWidth = 16,
    tabClassName = "me-2",
    iconClassName = "mx-1",
  } = tabProps;

  return (
    <li className={tabClassName}>
      <a
        href="#"
        className="inline-flex items-center justify-center p-4 border-b border-transparent rounded-t-base hover:text-fg-brand hover:border-brand group"
      >
        <Image
          className={iconClassName}
          src={iconPath}
          width={iconHeight}
          height={iconWidth}
          alt={""}
        ></Image>
        {title}
      </a>
    </li>
  );
}

function TabContainer({ tabs, customClassName = "" }: KTabContainerProps) {
  return (
    <div className={customClassName}>
      <ul className="justify-center flex flex-wrap text-sm font-medium text-center text-body border-b border-default">
        {tabs.map((tab, index) => {
          return <Tab key={"tab" + index} tabProps={tab}></Tab>;
        })}
      </ul>
    </div>
  );
}

export default TabContainer;
