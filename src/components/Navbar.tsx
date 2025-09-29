import { ChevronDown, Send } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import WorkspacePopover from "./WorkspacePopover";

export default function Navbar() {

  return (
    <div className="flex items-center justify-between px-2 py-2 border-b-[1px] border-b-gray-600 shadow-md">
      {/* lett side  */}
      <div className="flex items-center justify-center space-x-2">
        <Send className="w-4 h-4 text-teal-500 font-bold" />
        <h1 className="font-bold ">
          <span className="text-teal-600">API</span>-Tester
        </h1>
        <div className="hover:bg-gray-500 p-2 rounded-md">
          <Popover>
            <PopoverTrigger>
                <div className="flex items-center justify-center space-x-2 relative min-w-28 ">
                    <div>Workspace</div>
                    <ChevronDown className="w-5 h-5 text-gray-300 absolute top-0.5 -right-1" />
                </div>
            </PopoverTrigger>
            <PopoverContent className="bg-[#192a30] text-gray-200 ml-28 mt-2  rounded-none border-gray-600 p-0 w-[460px] shadow-2xl py-4 h-[560px]">
              <WorkspacePopover />
            </PopoverContent>
          </Popover>
        </div>
      </div>
      {/* middle side  */}
      {/* right side  */}
    </div>
  );
}
