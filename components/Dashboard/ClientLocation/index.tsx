import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ClientLocation } from "@/hooks/dashboard1hooks";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ClientLocationsProps {
  locations: ClientLocation[];
}

export const ClientLocations = ({ locations }: ClientLocationsProps) => {
  const [selectedClient, setSelectedClient] = useState("All Clients");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  return (
    <div className="bg-white rounded-lg p-6 ">
      <div className="flex items-center justify-between mb-4">
        <h2 className=" md:text-lg text-[1rem] font-semibold text-gray-900">
          Client Locations
        </h2>
        <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-gray-600">
                {selectedClient} <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => setSelectedClient("All Clients")}
              >
                All Clients
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSelectedClient("Active Clients")}
              >
                Active Clients
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSelectedClient("Inactive Clients")}
              >
                Inactive Clients
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-gray-600">
                {selectedCity} <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setSelectedCity("All Cities")}>
                All Cities
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCity("Lahore")}>
                Lahore
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCity("Karachi")}>
                Karachi
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCity("Islamabad")}>
                Islamabad
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-gray-600">
                {selectedStatus} <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setSelectedStatus("All Status")}>
                All Status
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedStatus("Active")}>
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedStatus("Pending")}>
                Pending
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedStatus("Closed")}>
                Closed
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Filters <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="p-2 space-y-2">
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    Client
                  </p>
                  <select
                    value={selectedClient}
                    onChange={(e) => setSelectedClient(e.target.value)}
                    className="w-full p-2 border rounded text-sm"
                  >
                    <option>All Clients</option>
                    <option>Active Clients</option>
                    <option>Inactive Clients</option>
                  </select>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    City
                  </p>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full p-2 border rounded text-sm"
                  >
                    <option>All Cities</option>
                    <option>Lahore</option>
                    <option>Karachi</option>
                    <option>Islamabad</option>
                  </select>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    Status
                  </p>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full p-2 border rounded text-sm"
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Closed</option>
                  </select>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="h-[21.9rem] rounded-lg overflow-hidden bg-gray-100">
        <div className="relative w-full h-full bg-gradient-to-b from-yellow-100 to-green-100">
          {locations.map((location, index) => (
            <div
              key={location.id}
              className="absolute"
              style={{
                left: `${20 + index * 25}%`,
                top: `${30 + index * 15}%`,
              }}
            >
              <Avatar className="w-10 h-10 border-2 border-white shadow-lg">
                <AvatarImage src={location.image} alt={location.name} />
                <AvatarFallback>{location.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
          ))}
          <div className="absolute bottom-4 right-4 text-xs text-gray-500">
            Map data © 2024
          </div>
        </div>
      </div>
    </div>
  );
};
