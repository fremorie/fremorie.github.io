export default function Layout({ children }: LayoutProps<"/blog">) {
    return (
        <main className="p-4 sm:p-6 lg:p-10">
            <div className="border-2 border-(--line) px-6 py-[calc(8*var(--vh))] lg:px-[calc(5*var(--vw))]">
                <div className="mx-auto lg:max-w-[calc(90*var(--vw))]">{children}</div>
            </div>
        </main>
    );
}
