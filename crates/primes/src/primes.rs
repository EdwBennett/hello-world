fn main() {
    match next_prime(653) {
        Some(q) => println!("Next prime after 653 is {q}."),
        None => eprintln!("No next prime was returned."),
    }
}

/// Next prime after `p` via the slack method (Joshi, arXiv:2004.14819, §§3–4).
/// Precondition: `p` is prime. Returns `None` for p < 2.
pub fn next_prime(p: u64) -> Option<u64> {
    match p {
        0 | 1 => return None,
        2 => return Some(3),
        3 => return Some(5),
        _ => {}
    }
    let m = (p - 1) / 2; // largest potential divisor (Step 2)

    // Slacks lie in [1, m-1] (Step 4a); record which values occur.
    let mut seen = vec![false; m as usize];
    for d in 2..=m {
        let r = p % d;
        if r != 0 {
            seen[(d - r) as usize] = true; // == d*(p/d + 1) - p  (Eq. 4)
        }
    }

    // Steps 4(b)–(c): first missing even slack. Any even e >= m is
    // necessarily missing, which reproduces the paper's fallback value.
    let mut e = 2;
    while e < m && seen[e as usize] {
        e += 2;
    }
    Some(p + e) // Step 4(d)
}

#[cfg(test)]
mod tests {
    use super::next_prime;
    #[test]
    fn paper_examples() {
        for (p, q) in [(2, 3), (3, 5), (5, 7), (7, 11), (11, 13), (29, 31), (653, 659)] {
            assert_eq!(next_prime(p), Some(q));
        }
    }
}
