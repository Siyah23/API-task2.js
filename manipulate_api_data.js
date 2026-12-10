
const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function manipulateLibraryData() {
    try {
// Fetch the complete Library API data
        const response = await fetch(API_BASE_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch Library data");
        }

        const data = await response.json();

// Extract the collections
        const books = data.books;
        const authors = data.authors;
        const members = data.members;
        const loans = data.loans;

        console.log("========== ALL BOOKS ==========");
        console.log(books);


// 1. FILTER: Get Fantasy books
        const fantasyBooks = books.filter(book =>
            book.genre === "Fantasy"
        );

        console.log("========== FANTASY BOOKS ==========");
        console.log(fantasyBooks);


// 2. SORT: Highest rating first
        const sortedBooks = [...books].sort((a, b) =>
            b.rating - a.rating
        );

        console.log("========== BOOKS SORTED BY RATING ==========");
        console.log(sortedBooks);


// 3. FIND: First book published before 1950
        const oldBook = books.find(book =>
            book.year < 1950
        );

        console.log("========== BOOK BEFORE 1950 ==========");
        console.log(oldBook);


// 4. REDUCE: Calculate average pages
        const totalPages = books.reduce((total, book) =>
            total + book.pages, 0
        );

        const averagePages = (totalPages / books.length).toFixed(1);

        console.log("========== AVERAGE PAGES ==========");
        console.log(averagePages);


// 5. MAP: Add authorName to every book
        const booksWithAuthors = books.map(book => {
            const author = authors.find(author =>
                author.id === book.authorId
            );

            return {
                ...book,
                authorName: author ? author.name : "Unknown"
            };
        });

        console.log("========== BOOKS WITH AUTHORS ==========");
        console.log(booksWithAuthors);


// 6. FIND AUTHOR 6 and FILTER their books
        const author = authors.find(author =>
            author.id === 6
        );

        const authorsBooks = books.filter(book =>
            book.authorId === 6
        );

        const authorTitles = authorsBooks.map(book =>
            book.title
        );

        console.log(`========== BOOKS BY ${author.name} ==========`);
        console.log(authorTitles);


// 7. FILTER LOANS FOR MEMBER 1
        const memberLoans = loans.filter(loan =>
            loan.memberId === 1
        );

        console.log("========== MEMBER 1 LOANS ==========");
        console.log(memberLoans);

        console.log(
            `Member 1 has borrowed ${memberLoans.length} books.`
        );

    } catch (error) {
        console.error("Library API Error:", error.message);
    }
}

// Run the program
manipulateLibraryData();
