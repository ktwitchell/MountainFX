export default function PedalIcon({ src, pedal }: { src: string, pedal: string }) {

    return (
        <div className={`pedal-type-${pedal} pedal-icon-container`}>
            <svg className="pedal-icon">
                <use href={src} />
            </svg>
        </div>


    )
}