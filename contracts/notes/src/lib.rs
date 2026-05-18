#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Env, String, Symbol, Vec, symbol_short};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct CycleRecord {
    pub id: u64,
    pub start_date: String,
    pub end_date: String,
    pub mood: String,
    pub symptoms: String,
    pub notes: String,
}

const CYCLE_DATA: Symbol = symbol_short!("CYCLES");
const COUNT: Symbol = symbol_short!("COUNT");

#[contract]
pub struct MenstrualTrackerContract;

#[contractimpl]
impl MenstrualTrackerContract {
    pub fn create_record(
        env: Env,
        start_date: String,
        end_date: String,
        mood: String,
        symptoms: String,
        notes: String,
    ) -> CycleRecord {
        let mut records: Vec<CycleRecord> = env
            .storage()
            .instance()
            .get(&CYCLE_DATA)
            .unwrap_or(Vec::new(&env));

        let count: u64 = env.storage().instance().get(&COUNT).unwrap_or(0);
        let new_id = count + 1;

        let record = CycleRecord {
            id: new_id,
            start_date,
            end_date,
            mood,
            symptoms,
            notes,
        };

        records.push_back(record.clone());

        env.storage().instance().set(&CYCLE_DATA, &records);
        env.storage().instance().set(&COUNT, &new_id);

        record
    }

    pub fn get_records(env: Env) -> Vec<CycleRecord> {
        env.storage()
            .instance()
            .get(&CYCLE_DATA)
            .unwrap_or(Vec::new(&env))
    }

    pub fn update_record(
        env: Env,
        id: u64,
        start_date: String,
        end_date: String,
        mood: String,
        symptoms: String,
        notes: String,
    ) -> CycleRecord {
        let mut records: Vec<CycleRecord> = env
            .storage()
            .instance()
            .get(&CYCLE_DATA)
            .unwrap_or(Vec::new(&env));

        let mut updated_record = CycleRecord {
            id: 0,
            start_date: String::from_str(&env, ""),
            end_date: String::from_str(&env, ""),
            mood: String::from_str(&env, ""),
            symptoms: String::from_str(&env, ""),
            notes: String::from_str(&env, ""),
        };

        for i in 0..records.len() {
            let record = records.get(i).unwrap();

            if record.id == id {
                updated_record = CycleRecord {
                    id,
                    start_date: start_date.clone(),
                    end_date: end_date.clone(),
                    mood: mood.clone(),
                    symptoms: symptoms.clone(),
                    notes: notes.clone(),
                };

                records.set(i, updated_record.clone());
                break;
            }
        }

        env.storage().instance().set(&CYCLE_DATA, &records);

        updated_record
    }

    pub fn delete_record(env: Env, id: u64) -> Vec<CycleRecord> {
        let records: Vec<CycleRecord> = env
            .storage()
            .instance()
            .get(&CYCLE_DATA)
            .unwrap_or(Vec::new(&env));

        let mut new_records: Vec<CycleRecord> = Vec::new(&env);

        for i in 0..records.len() {
            let record = records.get(i).unwrap();

            if record.id != id {
                new_records.push_back(record);
            }
        }

        env.storage().instance().set(&CYCLE_DATA, &new_records);

        new_records
    }

    pub fn get_cycle_prediction(env: Env) -> String {
        String::from_str(
            &env,
            "Next cycle is estimated around 28 days after your latest start date.",
        )
    }
}