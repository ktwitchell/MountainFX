export default function MenuItem({label, url, icon, ori}:{label:string; url:string; icon:string; ori?:string}) {

    return (
        <div className='menuItem'>
            <a className={`btn ${ori ? 'ori_'+ori : 'ori_R' }`} href={url}>
                <i className={`icon fa-solid ${icon ? icon: ''}`} />
                <span className='label'>{label}</span>
            </a>
        </div>
    );

}