import { Outlet } from 'react-router-dom';
import LayoutDefaultHeader from './layout_default_header';
import LayoutDefaultFooter from './layout_default_footer';
import LayoutDefaultMain from './layout_default_main';

export default function LayoutDefault() {
    return (
        <div className='layout'>
            <LayoutDefaultHeader />
            <LayoutDefaultMain>
                <Outlet />
            </LayoutDefaultMain>
            {/* <LayoutDefaultFooter /> */}
        </div>
    );
}