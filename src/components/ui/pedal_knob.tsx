export default function PedalKnob({ label, value = 0 }: { label: string; value?: number }) {


    const totalSweep = 300; // degrees
    const zeroAngle = -150; // degrees
    const valueToAngle = (value: number) => {
        // Map value (0-100) to angle (-150 to 150 degrees)
        console.log("Value:", value, "Angle:", (value / 100) * totalSweep + zeroAngle);
        return (value / 100) * totalSweep;
    }

    return (
        <div className='ctrl ctrl-knob'>
            <div className="outer">
                <div className="knob" style={{ transform: `rotate(${valueToAngle(value)}deg)` }}>
                    <div className="indicator"></div>
                </div>
            </div>
            <div className='label'>{label}</div>
        </div>

    )
}