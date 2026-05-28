import Button from '@/components/Button';

export const metadata = {
	title: 'Next project',
	description: 'Learning Next.js',
	keywords: 'business, next js, react',
};

export default function Home() {
	return (
		<section className="content">
			<h1> Изучение Next.js </h1>
			<p>
				Next.js — это метафреймворк на базе React для разработки
				клиент-серверных приложений как для мобильных платформ, так и
				для веба. Если говорить проще, то Next.js помогает решить
				проблемы, которые есть в React и добавляет новые функции для
				более удобной и быстрой работы.
			</p>
			<Button />
		</section>
	);
}
