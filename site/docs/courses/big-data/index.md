---
id: index
slug: /big-data
title: "Big Data Engineering"
description: "This course covers distributed data processing at scale. From Hadoop's HDFS and MapReduce through Apache Spark's RDDs, DataFrames, Structured Streaming"
---

# Big Data Engineering

## Course Overview

This course covers distributed data processing at scale. From Hadoop's HDFS and MapReduce through Apache Spark's RDDs, DataFrames, Structured Streaming, and MLlib — you will learn to build production data pipelines that process terabytes to petabytes.

**Target Audience:** Data engineers, ML engineers, backend developers moving into data-intensive roles.

**Prerequisites:** Python, SQL, basic Linux CLI.

## Chapter List

| # | Chapter | Topics |
|---|---------|--------|
| 01 | [Introduction to Big Data](01-introduction.md) | 3 V's, distributed computing challenges, ecosystem overview |
| 02 | [Hadoop: HDFS, MapReduce & YARN](02-hadoop.md) | HDFS architecture, MapReduce paradigm, YARN resource management |
| 03 | [Apache Spark Basics](03-spark-basics.md) | RDDs, DataFrames, Spark SQL, Catalyst optimizer, Tungsten |
| 04 | [Spark MLlib](04-spark-mllib.md) | ML pipelines, feature transformers, distributed training, model export |
| 05 | [Ecosystem Tools](05-ecosystem.md) | Hive, HBase, Kafka, Parquet, Avro, cloud-native alternatives |

## Version

**Version:** 1.0 — June 2026


## Course practice checkpoint

A batch job groups 1 million events by device ID, but one device produces half the events. Predict the effect on the workers.

**Answer check.** The hot key can dominate one partition and make it finish last. For a sum or count, consider partial aggregation before the final merge.
