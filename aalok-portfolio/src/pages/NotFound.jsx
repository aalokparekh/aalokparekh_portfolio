import SEO from "../components/SEO";
import Button from "../components/Button";

function NotFound() {
    return (
        <main className="container-custom flex min-h-screen flex-col items-center justify-center py-20 text-center">
            <SEO
                title="Page Not Found"
                description="The requested page could not be found."
                path="/404"
                noIndex={true}
            />
            <p className="text-7xl font-bold text-accent sm:text-9xl">
                404
            </p>

            <h1 className="mt-6 text-3xl font-bold">
                Page Not Found
            </h1>

            <p className="mt-4 max-w-md leading-7 text-muted">
                The page you are looking for may have been moved
                or does not exist.
            </p>

            <div className="mt-8">
                <Button to="/">
                    Back to Home
                </Button>
            </div>

        </main>
    );
}

export default NotFound;
