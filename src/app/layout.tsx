// import LeftBar from '@/components/LeftBar';
import './globals.css';
// import RightBar from '@/components/RightBar';
import { ClerkProvider } from '@clerk/nextjs';

export default function AppLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<ClerkProvider>
{/* 
		<html lang='en' suppressHydrationWarning>
			<body suppressHydrationWarning> */}

		<html lang='en'>
			<body>

						{children}
			</body>
		</html>
		</ClerkProvider>
	);
}