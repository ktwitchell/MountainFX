export default function LayoutDefaultMain({children}: { children: React.ReactNode }) {

    return (
        <main className='layout-main'>
            <div className='content_limitW'>
                <div className='content'>{children}</div>
            </div>
        </main>
    )
}