def fibonacci_iterative(n_terms):
    """
    Generates the Fibonacci series up to n_terms using an iterative approach.
    """
    if n_terms <= 0:
        print("Please enter a positive integer.")
        return
    elif n_terms == 1:
        print("Fibonacci series: 0")
        return

    a, b = 0, 1
    print("Fibonacci series:")
    print(a, end=" ")
    if n_terms > 1:
        print(b, end=" ")

    for _ in range(2, n_terms):
        next_term = a + b
        print(next_term, end=" ")
        a = b
        b = next_term
    print() # For a new line after the series

# Example usage:
fibonacci_iterative(10)
