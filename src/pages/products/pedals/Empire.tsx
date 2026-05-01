import Pedal, { type type_Pedal } from './Pedal';

export default function PagePedal() {


    var pedalObj: type_Pedal = {
        name: 'Empire',
        description: 'Like all MFX pedals, the Empire was designed to be versatile and flexible. With a wide range of gain and tonal character, this high gain pedal is at home anywhere from classic rock to 80s thrash.',
        ctrls: [
            {
                type: 'knob',
                fullname: 'Presence',
                label: 'Pres',
                description: 'A basic post-gain tone control to dial in the top end. Right for bright, left for dark.'
            },
            {
                type: 'switch',
                fullname: 'Zing',
                label: 'Zing',
                description: 'In the up position this is effectively a razor blade (or a machete, you decide) to make you cut through any mix.'
            },
            {
                type: 'knob',
                fullname: 'Tone',
                label: 'Tone',
                description: 'This is a pre-gain tone circuit. You can think of it almost like a tilt control. Turn right to increase treble, upper mids and tightness. Turn left for a thicker, darker sound.'
            },
            {
                type: 'knob',
                fullname: 'Volume',
                label: 'Vol',
                description: 'Controls the overall output volume.'
            },
            {
                type: 'switch',
                fullname: 'Deep',
                label: 'Deep',
                description: 'Adds a little something extra to your bass response. Flip this switch to the up position when you have the tone knob turned up to regain some lost bottom end. Flip it down with the tone knob turned down to get the dark tones with less mud.'
            },
            {
                type: 'knob',
                fullname: 'Gain',
                label: 'Gain',
                description: 'You know what this does. The sweet spot starts around 9 o\'clock and carries on all the way to maxed out.'
            }
        ]
    }



    return (
        <Pedal pedal={pedalObj} />
    )
}