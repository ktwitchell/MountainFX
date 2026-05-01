import PedalKnob from "./pedal_knob";
import PedalSwitch from "./pedal_switch";
import type { type_PedalCtrl } from "../../pages/products/pedals/Pedal";



export default function PedalCtrlListItem({ ctrl }: { ctrl: type_PedalCtrl }) {
    return (
        <div className="item">
            <div className="view">
                {
                    (() => {
                        switch (ctrl.type) {
                            case 'knob':
                                return <PedalKnob label={ctrl.label} />

                            case 'switch':
                                return <PedalSwitch label={ctrl.label} />
                        }
                    })()
                }
            </div>
            <div className="title">{ctrl.fullname}</div>
            <div className="description">{ctrl.description}</div>
        </div>
    )
}