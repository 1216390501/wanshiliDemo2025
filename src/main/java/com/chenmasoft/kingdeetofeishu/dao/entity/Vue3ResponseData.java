package com.chenmasoft.kingdeetofeishu.dao.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Vue3ResponseData<T> {
    private int code;
    private String message;
    private T data;

}
