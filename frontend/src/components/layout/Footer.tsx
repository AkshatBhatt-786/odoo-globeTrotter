import React from "react";
import { GlobeIcon } from "../ui/Icons";

const Footer: React.FC = () => (
  <footer className="border-t border-slate-200 bg-white py-4 px-6">
    <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-primary-600 rounded-md flex items-center justify-center">
          <GlobeIcon className="w-3 h-3 text-white" />
        </div>
        <span className="font-semibold text-slate-500">GlobeTrotter</span>
        <span>— Plan your Incredible India journey.</span>
      </div>
      <span>© {new Date().getFullYear()} GlobeTrotter. All rights reserved.</span>
    </div>
  </footer>
);

export default Footer;
