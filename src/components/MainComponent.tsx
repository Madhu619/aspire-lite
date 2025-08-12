import React from "react";

type MainComponentProps = React.PropsWithChildren<{}>;

const MainComponent: React.FC<MainComponentProps> = ({ children }) => {
  return <main className="flex-1 p-8 bg-white min-h-screen">{children}</main>;
};

export default MainComponent;
