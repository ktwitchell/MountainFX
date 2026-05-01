import MenuMain from "./menu_main";

export default function LayoutDefaultHeader() {

    return (
        <header className='layout-header'>
            <div className='content_limitW'>
                <div className="content">
                    <div className="content_l logo">
                        {/* <svg className='logo_bg'>
                                    <use href='/img/logo_bg_solid_flat_top.svg' />
                        </svg> */}
                        <svg className='mfx_logo'>
                                    <use href='/img/mfx_logo.svg' />
                        </svg>
                    </div>
                    <div className='content_r nav_main'>
                        <MenuMain />
                    </div>
                </div>
            </div>
        </header>
    )
}