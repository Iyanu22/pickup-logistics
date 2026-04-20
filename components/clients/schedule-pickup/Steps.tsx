"use clients";

import { Fragment, useState } from "react";
import { MoveLeft } from "lucide-react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";


const STEPS = ['Pick up details', 'Package Details', 'Review & Confirm'];

const Steps = () => {
  const [step, setStep] = useState(0)

  return (
    <div>
        <div>
            <div 
                onClick={() => setStep(s => s - 1)}
                className="flex flex-row items-center gap-4 max-w-250 mx-auto mb-10 lg:mb-20 "
            >
                <MoveLeft size={30} className="text-white"/>
                {STEPS.map((label, i) => (
                    <p 
                        key={i}
                        className="text-white text-[26px] font-semibold"
                    >
                        {step == i && label}
                    </p>
                ))}
            </div>
            <div className="flex items-center gap-0 mb-8 max-w-2xl mx-auto">
                {STEPS.map((label, i) => (
                    <Fragment key={i}>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[18px] font-medium
                        ${i < step ? 'bg-purple-600 text-white' : i === step ? 'bg-white text-black' : 'bg-white/10 text-white/40'}`}>
                        {i < step ? '✓' : i + 1}
                        </div>
                        {i < STEPS.length - 1 && (
                        <div className={`flex-1 h-1.5 ${i < step ? 'bg-purple-600' : 'bg-white/15'}`} />
                        )}
                    </Fragment>
                ))}
            </div>
        </div>
        
        <div>
            {step === 0 && <StepOne />}
            {step === 1 && <StepTwo  />}
            {step === 2 && <StepThree />}
        </div>

    </div>
  )
}

export default Steps