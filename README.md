# 🌸 StellarCycle

## Project Description

StellarCycle is a simple decentralized menstrual cycle tracker built using Stellar Soroban smart contracts. This application allows users to record and manage their menstrual cycle history securely on the Stellar testnet blockchain.

Users can store cycle information such as start date, end date, mood, symptoms, and personal notes. The project demonstrates the implementation of CRUD (Create, Read, Update, Delete) operations using Soroban smart contracts.

This project was created as a submission for the Build on Stellar workshop.

---

## Project Vision

The vision of StellarCycle is to provide a simple, private, and user-friendly menstrual tracking application powered by decentralized blockchain technology.

By utilizing Stellar Soroban smart contracts, the project demonstrates how personal tracking applications can leverage transparency, immutability, and decentralized storage concepts in Web3 development.

---

---

## Contract ID

```text
CARN4WEEEWSNZJDPC4MUF26VI5ZQVIBA6LWM42VTODQ6MWN6R4BNPOH7
```

---

## Network

```text
Stellar Testnet
```

## Key Features

- Add menstrual cycle records
- View cycle history
- Edit existing records
- Delete cycle records
- Track mood and symptoms
- Add personal notes
- Simple next cycle prediction

---

## Smart Contract Functions

The Soroban smart contract includes the following functions:

```rust
create_record()
get_records()
update_record()
delete_record()
get_cycle_prediction()