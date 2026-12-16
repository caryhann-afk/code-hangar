fn main() {
    let flights: Vec<u32> = vec![12, 24, 31, 5, 27, 13];

    let total: u32 = flights.iter().sum();
    let longest = flights.iter().max().unwrap();
    let long: Vec<u32> = flights.iter().filter(|m| **m >= 20).cloned().collect();
    let short = flights.iter().filter(|m| **m < 10).count();
    let average = total as f64 / flights.len() as f64;

    println!("Flights: {}", flights.len());
    println!("Total: {total} minutes");
    println!("Longest: {longest} minutes");
    println!("Long flights: {:?}", long);
    println!("Short flights: {short}");
    println!("Average: {:.1} minutes", average);
}
