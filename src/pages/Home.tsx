import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Welcome to Our Awesome App</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          The best place to manage your tasks and boost your productivity.
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/get-started">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link to="/features">
            <Button size="lg" variant="outline">Learn More</Button>
          </Link>
        </div>
        {/* Added Login and Register links here */}
        <div className="mt-8 flex justify-center space-x-4">
          <Link to="/login">
            <Button size="sm" variant="secondary">Log In</Button>
          </Link>
          <Link to="/register">
            <Button size="sm">Sign Up</Button>
          </Link>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-4xl font-bold text-center mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Feature One</CardTitle>
              <CardDescription>Brief description of feature one.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Detailed explanation of why feature one is great and how it helps the user.</p>
            </CardContent>
            <CardFooter>
              <Link to="/features#feature-one">
                <Button variant="link">Details</Button>
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Feature Two</CardTitle>
              <CardDescription>Brief description of feature two.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Detailed explanation of why feature two is great and how it helps the user.</p>
            </CardContent>
            <CardFooter>
              <Link to="/features#feature-two">
                <Button variant="link">Details</Button>
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Feature Three</CardTitle>
              <CardDescription>Brief description of feature three.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Detailed explanation of why feature three is great and how it helps the user.</p>
            </CardContent>
            <CardFooter>
              <Link to="/features#feature-three">
                <Button variant="link">Details</Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Sign up today and experience the difference.
        </p>
        <Link to="/register">
          <Button size="lg">Sign Up Now</Button>
        </Link>
      </section>
    </div>
  );
};

export default Home;