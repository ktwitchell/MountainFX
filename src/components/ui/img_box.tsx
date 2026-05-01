export default function ImgBox({ imgPath, children, mode }: { imgPath: string; children: React.ReactNode; mode?: string }) {

 

    return (
        <div className={`imgBox ${mode ? mode : ''}`}>
            <div className='img_holder'>
                <img src={imgPath} />
            </div>
            <div className='html_holder'>
                {children}
            </div>
        </div>

    )
}