# Assign funds and create payout

Manual browser test record for `https://aa-dev-stellar.rahat.io`, performed on
2026-11-02.

## Test environment

- Project: **CVA project** (project code **CVA**).
- Page: **Fund Management**.

## Step-by-step process

1. Sign in to Rahat and open the **CVA project**.
2. Open **Fund Management** and click **Assign Funds**.
3. Enter **Fund Assignment** as the title.
4. Select the last beneficiary group, **new group for test**.
5. Set **Token Amount Per Beneficiary** to **1**. Verify the total token amount
   is **1**.
6. Click **Confirm**, then select **Create Payout**.
7. Verify **CVA** is selected as the payout method and **Online** is enabled.
8. Click **Continue** and review the assignment and payout details.
9. Click **Confirm**.
10. Verify the app reports **Token reserve added successfully**.

## Results

- Fund assignment to the last beneficiary group: **Passed**.
- Token amount per beneficiary: **1**; total token amount: **1**.
- Payout method: **CVA**; mode: **Online**.
- Payout confirmation: **Passed**.
