
//import PedalIcon from "../../../components/ui/pedal_icon";
import PedalKnob from "../../../components/ui/pedal_knob";
import PedalSwitch from "../../../components/ui/pedal_switch";
import PedalCtrlListItem from "../../../components/ui/pedal_ctrl_list_item";


export interface type_Pedal {
    name: string;
    description: string;
    ctrls: type_PedalCtrl[];
}

export interface type_PedalCtrl {
    type: 'knob' | 'switch';
    fullname: string;
    label: string;
    description: string;
}

export default function Pedal({ pedal }: { pedal: type_Pedal }) {
    return (
        
            <div className={`product pedal pedal_${pedal.name.toLowerCase()}`}>
                <header>
                    
                    <h1>{pedal.name}</h1>
                </header>
                <div className="section">
                    <header className="header">
                        <h2>Controls</h2>
                    </header>
                    <div className="cols cols_1_3">
                        <div className="col">
                            <div className='ctrls'>
                                {pedal.ctrls.map((prop) => {
                                    switch (prop.type) {
                                        case 'knob':
                                            return <PedalKnob label={prop.label} />

                                        case 'switch':
                                            return <PedalSwitch label={prop.label} />
                                    }
                                })}

                            </div>
                        </div>
                        <div className="col">

                            <div className="ctrlsList">
                                {pedal.ctrls.map((item) => {
                                    return <PedalCtrlListItem ctrl={item} key={item.label} />
                                })}
                            </div>

                        </div>
                    </div>
                    
                </div>
                <div className="section">
                        <header className="header">
                            <h2>Inputs | Outputs | Power</h2>
                        </header>
                        <div className="cols cols_1_3">
                            <div className="col">

                            </div>
                            <div className="col">


                            </div>
                        </div>
                    </div>
            </div>
        
    )
}