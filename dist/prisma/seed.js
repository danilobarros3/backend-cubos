"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Iniciando seed do banco de dados...');
    console.log('👥 Criando usuários...');
    const users = await Promise.all([
        prisma.user.upsert({
            where: { email: 'admin@cubos.com' },
            update: {},
            create: {
                name: 'Admin Cubos',
                email: 'admin@cubos.com',
                password: await bcrypt.hash('123456', 10),
            },
        }),
        prisma.user.upsert({
            where: { email: 'usuario@teste.com' },
            update: {},
            create: {
                name: 'Usuário Teste',
                email: 'usuario@teste.com',
                password: await bcrypt.hash('123456', 10),
            },
        }),
        prisma.user.upsert({
            where: { email: 'cinefilo@movies.com' },
            update: {},
            create: {
                name: 'Cinéfilo Movies',
                email: 'cinefilo@movies.com',
                password: await bcrypt.hash('123456', 10),
            },
        }),
    ]);
    console.log(`✅ ${users.length} usuários criados`);
    console.log('🎬 Criando filmes...');
    const movies = await Promise.all([
        prisma.movies.create({
            data: {
                title: 'Inception',
                popularity: 8.8,
                duration: 148,
                releaseDate: new Date('2010-07-16'),
                synopsis: 'Dom Cobb é um ladrão especializado em extrair segredos do subconsciente das pessoas durante o sono.',
                imageUrl: 'https://example.com/inception.jpg',
                budget: 160000000,
                originalLanguage: 'en',
                vote: 85,
                revenue: 836800000,
                genres: [client_1.Genre.ACTION, client_1.Genre.SCIENCE_FICTION],
                trailerUrl: 'https://www.youtube.com/watch?v=d3A3-zSOBT4',
                userId: users[0].id,
            },
        }),
        prisma.movies.create({
            data: {
                title: 'The Dark Knight',
                popularity: 9.0,
                duration: 152,
                releaseDate: new Date('2008-07-18'),
                synopsis: 'Batman deve aceitar um dos maiores testes psicológicos e físicos de sua capacidade de combater a injustiça.',
                imageUrl: 'https://example.com/dark-knight.jpg',
                budget: 185000000,
                originalLanguage: 'en',
                vote: 90,
                revenue: 1004558444,
                genres: [client_1.Genre.ACTION, client_1.Genre.DRAMA],
                trailerUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
                userId: users[0].id,
            },
        }),
        prisma.movies.create({
            data: {
                title: 'Parasite',
                popularity: 8.6,
                duration: 132,
                releaseDate: new Date('2019-05-30'),
                synopsis: 'Uma família pobre tenta se infiltrar em uma família rica através de empregos falsos.',
                imageUrl: 'https://example.com/parasite.jpg',
                budget: 11400000,
                originalLanguage: 'ko',
                vote: 86,
                revenue: 258800000,
                genres: [client_1.Genre.DRAMA, client_1.Genre.COMEDY],
                trailerUrl: 'https://www.youtube.com/watch?v=5xH0HfJHsaY',
                userId: users[1].id,
            },
        }),
        prisma.movies.create({
            data: {
                title: 'Get Out',
                popularity: 7.7,
                duration: 104,
                releaseDate: new Date('2017-02-24'),
                synopsis: 'Um jovem afro-americano visita os pais da namorada branca para um fim de semana.',
                imageUrl: 'https://example.com/get-out.jpg',
                budget: 4500000,
                originalLanguage: 'en',
                vote: 77,
                revenue: 255400000,
                genres: [client_1.Genre.HORROR, client_1.Genre.DRAMA],
                trailerUrl: 'https://www.youtube.com/watch?v=sRfnevzM9kQ',
                userId: users[1].id,
            },
        }),
        prisma.movies.create({
            data: {
                title: 'Spider-Man: Into the Spider-Verse',
                popularity: 8.4,
                duration: 117,
                releaseDate: new Date('2018-12-14'),
                synopsis: 'Miles Morales se torna o novo Spider-Man e deve aprender a controlar seus poderes.',
                imageUrl: 'https://example.com/spider-verse.jpg',
                budget: 90000000,
                originalLanguage: 'en',
                vote: 84,
                revenue: 375500000,
                genres: [client_1.Genre.ACTION, client_1.Genre.ADVENTURE],
                trailerUrl: 'https://www.youtube.com/watch?v=g4Hbz2jLxvQ',
                userId: users[2].id,
            },
        }),
        prisma.movies.create({
            data: {
                title: 'La La Land',
                popularity: 8.0,
                duration: 128,
                releaseDate: new Date('2016-12-25'),
                synopsis: 'Um músico de jazz e uma aspirante a atriz se apaixonam enquanto lutam por seus sonhos em Los Angeles.',
                imageUrl: 'https://example.com/la-la-land.jpg',
                budget: 30000000,
                originalLanguage: 'en',
                vote: 80,
                revenue: 448000000,
                genres: [client_1.Genre.DRAMA, client_1.Genre.COMEDY],
                trailerUrl: 'https://www.youtube.com/watch?v=0pdqf4P9MB8',
                userId: users[2].id,
            },
        }),
    ]);
    console.log(`✅ ${movies.length} filmes criados`);
    console.log('\n📊 Resumo do seed:');
    console.log(`👥 Usuários criados: ${users.length}`);
    console.log(`🎬 Filmes criados: ${movies.length}`);
    console.log('\n🔑 Credenciais dos usuários:');
    users.forEach(user => {
        console.log(`📧 ${user.email} | 🔐 Senha: 123456`);
    });
    console.log('\n🎬 Filmes adicionados:');
    movies.forEach(movie => {
        console.log(`🎭 ${movie.title} (${movie.releaseDate.getFullYear()}) - Gêneros: ${movie.genres.join(', ')}`);
    });
    console.log('\n✨ Seed concluído com sucesso!');
}
main()
    .catch((e) => {
    console.error('❌ Erro durante o seed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map