import { Layers, Users, type LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface Workspace {
  Icon: React.ReactNode;
  name: string;
}

const workspaces: Workspace[] = [
  { Icon: <Users className="w-4 h-4" />, name: "APITester" },
  { Icon: <Users className="w-4 h-4" />, name: "AKFAGestion" },
  { Icon: <Users className="w-4 h-4" />, name: "APITester" },
  { Icon: <Users className="w-4 h-4" />, name: "APITester" },
  { Icon: <Users className="w-4 h-4" />, name: "APITester" },
];

function WorkspacePopover() {
  return (
    <div className="flex flex-col h-full">
      {/* create workspace */}
      <div className="flex items-center space-x-8 p-2 cursor-pointer justify-between mt-1 ">
        <Input
          placeholder="Create Workspace"
          className="hover:border-green-400 forced-colors:border-green-400 border-green-400"
        />
        <Button className="p-2 bg-teal-500">+ Workspace</Button>
      </div>
      <div className="flex-1 ">
        {/* recently visited */}
        {/* more workspace  */}
        <div className="">
          <h1 className="font-bold text-gray-500 p-2">Recently Vesited</h1>
          {workspaces.map((workspace, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 hover:bg-gradient-to-r from-[#037673] to-[#79028e] p-2 pl-6 cursor-pointer"
            >
              <div>{workspace.Icon}</div>
              <p>{workspace.name}</p>
            </div>
          ))}
          <div>
            <h1 className="font-bold text-gray-500 p-2">More Worlspace</h1>
          </div>
        </div>
      </div>
      <div>
        {/* view all workspace  */}
        <div className="h-full">
          <div className="flex items-center space-x-2 hover:bg-gradient-to-r from-[#037673] to-[#79028e] p-2 pl-6 cursor-pointer h-ful">
            <Layers className="w-4 h-4" />
            <p>View all workspace</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkspacePopover;
