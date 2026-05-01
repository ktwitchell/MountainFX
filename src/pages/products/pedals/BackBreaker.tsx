import Pedal, { type type_Pedal } from './Pedal';

export default function PagePedal() {


    var pedalObj: type_Pedal = {
        name: 'Backbreaker',
        description: `Welcome to The Backbreaker,  Mountain Effects' obligatory take on a certain blues flavored overdrive! Many of us are familiar with this circuit and how it sounds (and its 100s of modified/clone versions). We feel we've found a little pocket of sound that wasn't quite filled out yet in this circuits ethos. Here's what you'll find familiar (and different) when dialing in the latest version`,
        ctrls: [
            {
                type: 'knob',
                fullname: 'Presence',
                label: 'Pres',
                description: `Here's where it gets a little interesting. The original's hardwired setting is around noon, but now you can go even darker to the left. When you want more sizzle, add some by turning it to the right without the instant harshness common to presence knobs on this circuit.`
            },
            {
                type: 'switch',
                fullname: 'Weight',
                label: 'Weight',
                description: `This is pretty self explanatory. In the up position this switch will reintroduce some of the low end that gets filtered out pre-gain. Useful at low gain, or if you want a brighter tone without sounding too thin.`
            },
            {
                type: 'knob',
                fullname: 'Tone',
                label: 'Tone',
                description: 'This remains the same; a simple post-gain tone knob. Right for bright, left for dark.'
            },
            {
                type: 'knob',
                fullname: 'Volume',
                label: 'Vol',
                description: 'Controls the overall output volume.'
            },
            {
                type: 'switch',
                fullname: 'Comp',
                label: 'Comp',
                description: `This one is more about feel than sound. In the up position you have more saturation and compression. Good for moderately heavy sounds. In the down position the original clipping arrangement is in place with an extra bonus. With the gain below 1 or 2 o'clock it behaves normally. Past there an extra set of clippers kick in to tame the clean blend. This makes for a very open and dynamic harder rhythm sound.`
            },
            {
                type: 'knob',
                fullname: 'Gain',
                label: 'Gain',
                description: `We're all familiar. But this pedal does away with the extra gain switches and hardwired options to bring you a full range of gain with just one knob. You'll find the same low gain sounds we all love below 11 o'clock. Past that are the classic higher gain sounds, with a few surprises up top. More on that later.`
            }
        ]
    }



    return (
        <Pedal pedal={pedalObj} />
    )
}