import LeftBar from '@/components/LeftBar';
import './globals.css';
import RightBar from '@/components/RightBar';

export default function RootLayout({
	children,
	modal, // 👈 required now
}: {
	children: React.ReactNode;
	modal: React.ReactNode;
}) {
	return (
		<html lang='en' suppressHydrationWarning>
			<body suppressHydrationWarning>
				<div className='max-w-screen-md lg:max-w-screen-lg xl:max-w-screen-xl xxl:max-w-screen-xxl flex justify-between mx-auto'>
					
					<div className='px-2 xs:px-4 xxl:px-8'>
						<LeftBar />
					</div>

					<div className='flex-1 lg:min-w-[600px] border-x-[1px] border-borderGray'>
						{children}
						{modal}
					</div>

					<div className='hidden lg:flex px-2 ml-4 xl:ml-8 flex-1'>
						<RightBar />
					</div>

				</div>
			</body>
		</html>
	);
}