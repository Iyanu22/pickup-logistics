"use client"
import { Pie, PieChart, ResponsiveContainer } from 'recharts';
import DashboardCard from './DashboardCard';

const data = [
    {name: "Available",  value: 124, color: "text-white"},
    {name: "Active",  value: 23, color: "text-accent-color"},
    {name: "Offline",  value: 12, color: "text-gray-400"},


]
export default function FleetCard() {
    return(
         <DashboardCard title="Fleet Status">
            <div className='flex items-center justify-between px-2'>
                {/* left stat-list */}
               <div className='flex flex-col gap-3'>
                {data.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                 
                        <div className="w-2 h-2 rounded-full shrink-0" 
                        style={{ backgroundColor: item.color }}/>
                           
                            <span className="text-white text-sm">
                                <span className="font-bold">{item.value}</span>{item.name}
                            </span>
                        </div>
                    
                ))}
                </div> 
                {/* pie chart */}
                <div className="relative w-28 h-28">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie 
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={50}
                        dataKey="value"
                        strokeWidth={0}
                        stroke= "none"/>
                            {/* {data.map((entry, index) => (
                                <Cell key={index} fill={entry.color}/>
                            ))}
                       */}
                    </PieChart>
                </ResponsiveContainer>
                {/* center text */}
                <div className='absolute inset-0 flex flex-col items-center justify-center'>
                    <p className='text-white text-xs'>Drivers</p>
                    <p className="text-white font-bold text-lg">124</p>
                </div>
                </div>
            </div>
            </DashboardCard>

    )
}