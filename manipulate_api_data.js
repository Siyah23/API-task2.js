// TODO: Fetch all books and use filter() to keep only the Fantasy books
const API_URL = "//matthew-dean-brown.github.io/lifechoices_api/";

async function getFantasyBooks() {
  try {
        const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const books = await response.json();

        const fantasyBooks = books.filter(book =>
            book.genre === "Fantasy"
        );

        console.log("Fantasy Books:", fantasyBooks);

    } catch (error) {
        console.log("Error fetching Fantasy books:", error.message);
    }
}
getFantasyBooks();

// TODO: Use sort() to order the books by rating, highest first
async function sortBooksByRating() {
    try {
        const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const books = await response.json();

        const sortedBooks = books.sort((a, b) =>
            b.rating - a.rating
        );

        console.log("Books sorted by rating:", sortedBooks);

    } catch (error) {
        console.log("Error sorting books:", error);
    }
}
sortBooksByRating();

// TODO: Use find() to get the first book published before 1950
async function findBook() {
    try {
        const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const books = await response.json();

        const oldBook = books.find(book =>
            book.year < 1950
        );

        console.log("First book published before 1950:", oldBook);

    } catch (error) {
        console.log("Error finding book:", error);
    }
}
findBook();

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
async function calculateAveragePages() {
    try {
        const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const books = await response.json();

        const totalPages = books.reduce((total, book) =>
            total + book.pages, 0
        );

        const averagePages = (totalPages / books.length).toFixed(1);

        console.log("Average number of pages:", averagePages);

    } catch (error) {
        console.log("Error calculating average pages:", error);
    }
}
calculateAveragePages();

// TODO: Fetch the authors and add an authorName property to each book using its authorId
async function addAuthorNames() {
    try {
        const [booksResponse, authorsResponse] = await Promise.all([
            fetch(`${API_URL}/books`),
            fetch(`${API_URL}/authors`)
        ]);

        if (!booksResponse.ok || !authorsResponse.ok) {
            throw new Error("Failed to fetch books or authors");
        }

        const books = await booksResponse.json();
        const authors = await authorsResponse.json();

        const booksWithAuthors = books.map(book => {
            const author = authors.find(author =>
                author.id === book.authorId
            );

            return {
                ...book,
                authorName: author ? author.name : "Unknown Author"
            };
        });

        console.log("Books with author names:", booksWithAuthors);

    } catch (error) {
        console.log("Error adding author names:", error);
    }
}
addAuthorNames();

// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
async function getBooksByAuthor() {
    try {
        const [authorResponse, booksResponse] = await Promise.all([
            fetch(`${API_URL}/authors/6`),
            fetch(`${API_URL}/books`)
        ]);

        if (!authorResponse.ok || !booksResponse.ok) {
            throw new Error("Failed to fetch author or books");
        }

        const author = await authorResponse.json();
        const books = await booksResponse.json();

        const authorsBooks = books.filter(book =>
            book.authorId === author.id
        );

        console.log(`Books written by ${author.name}:`);

        authorsBooks.forEach(book => {
            console.log(book.title);
        });

    } catch (error) {
        console.log("Error fetching author's books:", error);
    }
}
getBooksByAuthor();

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowe
async function getMemberLoans() {
    try {
        const response = await fetch(`${API_URL}/loans?memberId=1`);

        if (!response.ok) {
            throw new Error("Failed to fetch member loans");
        }

        const loans = await response.json();

        console.log(`Member 1 has borrowed ${loans.length} books.`);

    } catch (error) {
        console.log("Error fetching loans:", error.message);
    }
}

getMemberLoans();
