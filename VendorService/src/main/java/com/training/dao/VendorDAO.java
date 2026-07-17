package com.training.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.training.entity.VendorEntity;

@Repository
public interface VendorDAO extends JpaRepository<VendorEntity, String> {

}
