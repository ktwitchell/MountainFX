import MenuItem from "./menu_item";

export default function MenuMain() {

    const menuAr = 
     [
        {
            label: 'Products',
            url: '/',
            icon: 'fa-barcode'
        },
        {
            label: "Empire",
            url: '/products/pedals/empire/v1',
            icon: 'fa-newspaper'
        },
        {
            label: "BackBreaker",
            url: '/products/pedals/backbreaker/v1',
            icon: 'fa-newspaper'
        },
        {
            label: "What's New",
            url: '/reset',
            icon: 'fa-newspaper'
        },
        {
            label: 'Contact Us',
            url: '',
            icon: 'fa-envelope'
        }
        
    ];
    


    return (
        <div className='menu ori_R'>
            {menuAr.map((item) => {
                return <MenuItem key={item.label} icon={item.icon} url={item.url} label={item.label} />
            })}
        </div>
    );
}