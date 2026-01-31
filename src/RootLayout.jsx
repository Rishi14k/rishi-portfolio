import React from "react";
import "./index.css";

function RootLayout({children}) {
  return (
    <div className="font-sans antialiased bg-background text-foreground">
      {children}
    </div>
  );
}

export default RootLayout;
